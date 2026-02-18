const GRN = require("../models/GRN");
const PurchaseOrder = require("../models/PurchaseOrder");
const Product = require("../models/Product");

exports.getGRNs = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { grnNumber: { $regex: search, $options: "i" } },
        { purchaseOrderNumber: { $regex: search, $options: "i" } }
      ];
    }

    if (status) query.status = status;

    const grns = await GRN.find(query)
      .populate("supplier", "name")
      .populate("purchaseOrder", "orderNumber")
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await GRN.countDocuments(query);

    res.json({
      success: true,
      data: grns,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) }
    });
  } catch (error) {
    next(error);
  }
};

exports.getGRN = async (req, res, next) => {
  try {
    const grn = await GRN.findById(req.params.id)
      .populate("supplier")
      .populate("purchaseOrder")
      .populate("items.product");

    if (!grn) {
      return res.status(404).json({ success: false, message: "GRN not found" });
    }

    res.json({ success: true, data: grn });
  } catch (error) {
    next(error);
  }
};

exports.createGRN = async (req, res, next) => {
  try {
    const { purchaseOrder, items, notes } = req.body;

    const po = await PurchaseOrder.findById(purchaseOrder);
    if (!po) {
      return res.status(404).json({ success: false, message: "Purchase order not found" });
    }

    const enrichedItems = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findById(item.product);
        if (!product) throw new Error("Product not found");
        return {
          ...item,
          productName: product.title,
          sku: product.sku,
          unitCost: product.price.costPrice
        };
      })
    );

    const grn = await GRN.create({
      purchaseOrder,
      purchaseOrderNumber: po.orderNumber,
      supplier: po.supplier,
      supplierName: po.supplierName,
      items: enrichedItems,
      notes,
      createdBy: req.user.id,
      checkedBy: req.user.id
    });

    // Update PO status
    po.grn.push(grn._id);
    if (po.grn.length === 1) {
      po.grnStatus = "partial";
    } else {
      po.grnStatus = "completed";
      po.status = "received";
    }
    await po.save();

    // Update product stock
    for (const item of enrichedItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { "stock.quantity": item.acceptedQuantity }
      });
    }

    res.status(201).json({ success: true, data: grn });
  } catch (error) {
    next(error);
  }
};

exports.updateGRN = async (req, res, next) => {
  try {
    let grn = await GRN.findById(req.params.id);
    if (!grn) {
      return res.status(404).json({ success: false, message: "GRN not found" });
    }

    grn = await GRN.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: grn });
  } catch (error) {
    next(error);
  }
};

exports.deleteGRN = async (req, res, next) => {
  try {
    const grn = await GRN.findById(req.params.id);
    if (!grn) {
      return res.status(404).json({ success: false, message: "GRN not found" });
    }

    // Reverse stock updates
    for (const item of grn.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { "stock.quantity": -item.acceptedQuantity }
      });
    }

    await GRN.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "GRN deleted successfully" });
  } catch (error) {
    next(error);
  }
};

exports.getGRNStats = async (req, res, next) => {
  try {
    const stats = await GRN.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 }, totalCost: { $sum: "$totalCost" } } }
    ]);

    const totalGRNs = await GRN.countDocuments();

    res.json({
      success: true,
      data: { byStatus: stats, totalGRNs }
    });
  } catch (error) {
    next(error);
  }
};
