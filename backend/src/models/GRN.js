const mongoose = require("mongoose");

const grnItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  productName: String,
  sku: String,
  orderedQuantity: {
    type: Number,
    required: true
  },
  receivedQuantity: {
    type: Number,
    required: true,
    min: [0, "Received quantity cannot be negative"]
  },
  acceptedQuantity: {
    type: Number,
    required: true,
    min: [0, "Accepted quantity cannot be negative"]
  },
  rejectedQuantity: {
    type: Number,
    default: 0
  },
  rejectionReason: String,
  unitCost: Number,
  totalCost: Number,
  location: String,
  batchNumber: String,
  expiryDate: Date
});

const grnSchema = new mongoose.Schema({
  grnNumber: {
    type: String,
    unique: true
  },
  purchaseOrder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "PurchaseOrder",
    required: [true, "Purchase Order is required"]
  },
  purchaseOrderNumber: String,
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Supplier",
    required: [true, "Supplier is required"]
  },
  supplierName: String,
  items: [grnItemSchema],
  status: {
    type: String,
    enum: ["draft", "pending", "completed", "cancelled"],
    default: "draft"
  },
  receivedDate: {
    type: Date,
    default: Date.now
  },
  checkedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  notes: String,
  attachment: {
    fileName: String,
    filePath: String
  },
  totalItems: {
    type: Number,
    default: 0
  },
  totalQuantity: {
    type: Number,
    default: 0
  },
  totalCost: {
    type: Number,
    default: 0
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

// Generate GRN number before saving
grnSchema.pre("save", async function(next) {
  if (!this.grnNumber) {
    const count = await mongoose.model("GRN").countDocuments();
    this.grnNumber = `GRN${Date.now().toString().slice(-8)}${String(count + 1).padStart(4, "0")}`;
  }
  next();
});

// Calculate totals before saving
grnSchema.pre("save", function(next) {
  if (this.items && this.items.length > 0) {
    this.totalItems = this.items.length;
    this.totalQuantity = 0;
    this.totalCost = 0;
    
    this.items.forEach(item => {
      this.totalQuantity += item.acceptedQuantity;
      item.totalCost = item.acceptedQuantity * (item.unitCost || 0);
      this.totalCost += item.totalCost;
    });
  }
  next();
});

module.exports = mongoose.model("GRN", grnSchema);
