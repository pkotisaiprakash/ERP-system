const SalesOrder = require("../models/SalesOrder");
const Customer = require("../models/Customer");
const Product = require("../models/Product");

exports.getSalesOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, status, customer } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { orderNumber: { $regex: search, $options: "i" } },
        { customerName: { $regex: search, $options: "i" } }
      ];
    }

    if (status) query.status = status;
    if (customer) query.customer = customer;

    const salesOrders = await SalesOrder.find(query)
      .populate("customer", "name email")
      .populate("salesPerson", "name")
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await SalesOrder.countDocuments(query);

    res.json({
      success: true,
      data: salesOrders,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) }
    });
  } catch (error) {
    next(error);
  }
};

exports.getSalesOrder = async (req, res, next) => {
  try {
    const salesOrder = await SalesOrder.findById(req.params.id)
      .populate("customer")
      .populate("items.product")
      .populate("salesPerson", "name");

    if (!salesOrder) {
      return res.status(404).json({ success: false, message: "Sales order not found" });
    }

    res.json({ success: true, data: salesOrder });
  } catch (error) {
    next(error);
  }
};

exports.createSalesOrder = async (req, res, next) => {
  try {
    const { customer, items } = req.body;

    const customerDoc = await Customer.findById(customer);
    if (!customerDoc) {
      return res.status(404).json({ success: false, message: "Customer not found" });
    }

    const enrichedItems = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findById(item.product);
        if (!product) throw new Error("Product not found");
        return {
          ...item,
          productName: product.title,
          sku: product.sku,
          unitPrice: product.price.sellingPrice
        };
      })
    );

    const salesOrder = await SalesOrder.create({
      ...req.body,
      items: enrichedItems,
      customerName: customerDoc.name,
      customerEmail: customerDoc.email,
      createdBy: req.user.id,
      salesPerson: req.user.id
    });

    res.status(201).json({ success: true, data: salesOrder });
  } catch (error) {
    next(error);
  }
};

exports.updateSalesOrder = async (req, res, next) => {
  try {
    let salesOrder = await SalesOrder.findById(req.params.id);
    if (!salesOrder) {
      return res.status(404).json({ success: false, message: "Sales order not found" });
    }

    salesOrder = await SalesOrder.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, data: salesOrder });
  } catch (error) {
    next(error);
  }
};

exports.deleteSalesOrder = async (req, res, next) => {
  try {
    const salesOrder = await SalesOrder.findById(req.params.id);
    if (!salesOrder) {
      return res.status(404).json({ success: false, message: "Sales order not found" });
    }

    await SalesOrder.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Sales order deleted successfully" });
  } catch (error) {
    next(error);
  }
};

exports.getSalesOrderStats = async (req, res, next) => {
  try {
    const stats = await SalesOrder.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 }, totalValue: { $sum: "$grandTotal" } } }
    ]);

    const totalOrders = await SalesOrder.countDocuments();
    const totalRevenue = await SalesOrder.aggregate([
      { $match: { status: { $in: ["delivered", "paid"] } } },
      { $group: { _id: null, total: { $sum: "$grandTotal" } } }
    ]);

    res.json({
      success: true,
      data: {
        byStatus: stats,
        totalOrders,
        totalRevenue: totalRevenue[0]?.total || 0
      }
    });
  } catch (error) {
    next(error);
  }
};
