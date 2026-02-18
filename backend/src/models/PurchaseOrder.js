const mongoose = require("mongoose");

const purchaseOrderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  productName: String,
  sku: String,
  quantity: {
    type: Number,
    required: true,
    min: [1, "Quantity must be at least 1"]
  },
  unitPrice: {
    type: Number,
    required: true
  },
  discount: {
    type: Number,
    default: 0
  },
  taxRate: {
    type: Number,
    default: 0
  },
  total: Number
});

const purchaseOrderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true
  },
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Supplier",
    required: [true, "Supplier is required"]
  },
  supplierName: String,
  supplierEmail: String,
  items: [purchaseOrderItemSchema],
  subtotal: {
    type: Number,
    required: true,
    default: 0
  },
  totalDiscount: {
    type: Number,
    default: 0
  },
  totalTax: {
    type: Number,
    default: 0
  },
  grandTotal: {
    type: Number,
    required: true,
    default: 0
  },
  status: {
    type: String,
    enum: ["draft", "pending", "approved", "ordered", "partial", "received", "cancelled"],
    default: "pending"
  },
  paymentStatus: {
    type: String,
    enum: ["unpaid", "partial", "paid"],
    default: "unpaid"
  },
  paymentMade: {
    type: Number,
    default: 0
  },
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  notes: String,
  expectedDeliveryDate: Date,
  actualDeliveryDate: Date,
  grnStatus: {
    type: String,
    enum: ["pending", "partial", "completed"],
    default: "pending"
  },
  grn: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "GRN"
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  approvedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Generate order number before saving
purchaseOrderSchema.pre("save", async function(next) {
  if (!this.orderNumber) {
    const count = await mongoose.model("PurchaseOrder").countDocuments();
    this.orderNumber = `PO${Date.now().toString().slice(-8)}${String(count + 1).padStart(4, "0")}`;
  }
  next();
});

// Calculate totals before saving
purchaseOrderSchema.pre("save", function(next) {
  if (this.items && this.items.length > 0) {
    this.subtotal = 0;
    this.totalTax = 0;
    
    this.items.forEach(item => {
      const itemTotal = item.quantity * item.unitPrice - item.discount;
      const itemTax = itemTotal * (item.taxRate / 100);
      item.total = itemTotal + itemTax;
      this.subtotal += itemTotal;
      this.totalTax += itemTax;
    });
    
    this.grandTotal = this.subtotal + this.totalTax - this.totalDiscount;
  }
  next();
});

module.exports = mongoose.model("PurchaseOrder", purchaseOrderSchema);
