const mongoose = require("mongoose");

const salesOrderItemSchema = new mongoose.Schema({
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

const salesOrderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: [true, "Customer is required"]
  },
  customerName: String,
  customerEmail: String,
  items: [salesOrderItemSchema],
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
    enum: ["draft", "pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "returned"],
    default: "pending"
  },
  paymentStatus: {
    type: String,
    enum: ["unpaid", "partial", "paid", "refunded"],
    default: "unpaid"
  },
  paymentReceived: {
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
  billingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  notes: String,
  internalNotes: String,
  expectedDeliveryDate: Date,
  actualDeliveryDate: Date,
  salesPerson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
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
salesOrderSchema.pre("save", async function(next) {
  if (!this.orderNumber) {
    const count = await mongoose.model("SalesOrder").countDocuments();
    this.orderNumber = `SO${Date.now().toString().slice(-8)}${String(count + 1).padStart(4, "0")}`;
  }
  next();
});

// Calculate totals before saving
salesOrderSchema.pre("save", function(next) {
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

module.exports = mongoose.model("SalesOrder", salesOrderSchema);
