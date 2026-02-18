const PurchaseOrder = require("../models/PurchaseOrder");
const Supplier = require("../models/Supplier");
const Product = require("../models/Product");

exports.getPurchaseOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, status, supplier } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { orderNumber: { $regex: search, $options: "i" } },
        { supplierName: { $regex: search, $options: "i" } }
      ];
    }

    if (status) query.status = status;
    if (supplier) query.supplier = supplier;

    const purchaseOrders = await PurchaseOrder.find(query)
      .populate("supplier", "name email")
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await PurchaseOrder.countDocuments(query);

    res.json({
      success: true,
      data: purchaseOrders,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) }
    });
  } catch (error) {
    next(error);
  }
};

exports.getPurchaseOrder = async (req, res, next) => {
  try {
    const purchaseOrder = await PurchaseOrder.findById(req.params.id)
      .populate("supplier")
      .populate("items.product")
      .populate("grn");

    if (!purchaseOrder) {
      return res.status(404).json({ success: false, message: "Purchase order not found" });
    }

    res.json({ success: true, data: purchaseOrder });
  } catch (error) {
    next(error);
  }
};

exports.createPurchaseOrder = async (req, res, next) => {
  try {
    const { supplier, items } = req.body;

    const supplierDoc = await Supplier.findById(supplier);
    if (!supplierDoc) {
      return res.status(404).json({ success: false, message: "Supplier not found" });
    }

    const enrichedItems = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findById(item.product);
        if (!product) throw new Error("Product not found");
        return {
          ...item,
          productName: product.title,
          sku: product.sku,
          unitPrice: product.price.costPrice
        };
      })
    );

    const purchaseOrder = await PurchaseOrder.create({
      ...req.body,
      items: enrichedItems,
      supplierName: supplierDoc.name,
      supplierEmail: supplierDoc.email,
      createdBy: req.user.id
    });

    res.status(201).json({ success: true, data: purchaseOrder });
  } catch (error) {
    next(error);
  }
};

exports.updatePurchaseOrder = async (req, res, next) => {
  try {
    let purchaseOrder = await PurchaseOrder.findById(req.params.id);
    if (!purchaseOrder) {
      return res.status(404).json({ success: false, message: "Purchase order not found" });
    }

    purchaseOrder = await PurchaseOrder.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: purchaseOrder });
  } catch (error) {
    next(error);
  }
};

exports.deletePurchaseOrder = async (req, res, next) => {
  try {
    const purchaseOrder = await PurchaseOrder.findById(req.params.id);
    if (!purchaseOrder) {
      return res.status(404).json({ success: false, message: "Purchase order not found" });
    }

    await PurchaseOrder.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Purchase order deleted successfully" });
  } catch (error) {
    next(error);
  }
};

exports.getPurchaseOrderStats = async (req, res, next) => {
  try {
    const stats = await PurchaseOrder.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 }, totalValue: { $sum: "$grandTotal" } } }
    ]);

    const totalOrders = await PurchaseOrder.countDocuments();

    res.json({
      success: true,
      data: { byStatus: stats, totalOrders }
    });
  } catch (error) {
    next(error);
  }
};
