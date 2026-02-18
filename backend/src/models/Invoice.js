const mongoose = require("mongoose");

const invoiceItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product"
  },
  productName: String,
  sku: String,
  description: String,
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
  taxAmount: Number,
  total: Number
});

const invoiceSchema = new mongoose.Schema({
  invoiceNumber: {
    type: String,
    unique: true
  },
  salesOrder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SalesOrder"
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: [true, "Customer is required"]
  },
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  customerAddress: {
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
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  items: [invoiceItemSchema],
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
  amountPaid: {
    type: Number,
    default: 0
  },
  amountDue: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ["draft", "sent", "paid", "partial", "overdue", "cancelled", "refunded"],
    default: "draft"
  },
  paymentStatus: {
    type: String,
    enum: ["unpaid", "partial", "paid"],
    default: "unpaid"
  },
  paymentMethod: {
    type: String,
    enum: ["cash", "bank_transfer", "cheque", "upi", "card", "other"]
  },
  paymentDetails: {
    bankName: String,
    transactionId: String,
    chequeNumber: String,
    paymentDate: Date
  },
  invoiceDate: {
    type: Date,
    default: Date.now
  },
  dueDate: {
    type: Date,
    required: [true, "Due date is required"]
  },
  notes: String,
  termsAndConditions: String,
  taxNumber: String,
  salesPerson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  sentAt: Date,
  paidAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Generate invoice number before saving
invoiceSchema.pre("save", async function(next) {
  if (!this.invoiceNumber) {
    const count = await mongoose.model("Invoice").countDocuments();
    this.invoiceNumber = `INV${Date.now().toString().slice(-8)}${String(count + 1).padStart(4, "0")}`;
  }
  next();
});

// Calculate totals and amount due before saving
invoiceSchema.pre("save", function(next) {
  if (this.items && this.items.length > 0) {
    this.subtotal = 0;
    this.totalTax = 0;
    
    this.items.forEach(item => {
      const itemTotal = item.quantity * item.unitPrice - item.discount;
      const itemTax = itemTotal * (item.taxRate / 100);
      item.taxAmount = itemTax;
      item.total = itemTotal + itemTax;
      this.subtotal += itemTotal;
      this.totalTax += itemTax;
    });
    
    this.grandTotal = this.subtotal + this.totalTax - this.totalDiscount;
  }
  
  this.amountDue = this.grandTotal - (this.amountPaid || 0);
  
  if (this.amountDue <= 0) {
    this.status = "paid";
    this.paymentStatus = "paid";
  } else if (this.amountPaid > 0) {
    this.status = "partial";
    this.paymentStatus = "partial";
  }
  next();
});

module.exports = mongoose.model("Invoice", invoiceSchema);
