const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  sku: {
    type: String,
    required: [true, "SKU is required"],
    unique: true,
    uppercase: true,
    trim: true
  },
  title: {
    type: String,
    required: [true, "Product title is required"],
    trim: true,
    maxlength: [200, "Title cannot exceed 200 characters"]
  },
  description: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    trim: true
  },
  brand: {
    type: String,
    trim: true
  },
  unit: {
    type: String,
    enum: ["pcs", "kg", "g", "l", "ml", "box", "pack"],
    default: "pcs"
  },
  price: {
    costPrice: {
      type: Number,
      required: [true, "Cost price is required"],
      min: [0, "Cost price cannot be negative"]
    },
    sellingPrice: {
      type: Number,
      required: [true, "Selling price is required"],
      min: [0, "Selling price cannot be negative"]
    },
    mrp: {
      type: Number,
      min: [0, "MRP cannot be negative"]
    }
  },
  stock: {
    quantity: {
      type: Number,
      default: 0,
      min: [0, "Stock cannot be negative"]
    },
    reorderLevel: {
      type: Number,
      default: 10
    },
    warehouseLocation: {
      type: String,
      trim: true
    }
  },
  taxRate: {
    type: Number,
    default: 0,
    min: [0, "Tax rate cannot be negative"],
    max: [100, "Tax rate cannot exceed 100"]
  },
  images: [{
    url: String,
    alt: String
  }],
  isActive: {
    type: Boolean,
    default: true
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

// Virtual for profit margin
productSchema.virtual("profitMargin").get(function() {
  if (this.price && this.price.costPrice && this.price.sellingPrice) {
    return ((this.price.sellingPrice - this.price.costPrice) / this.price.costPrice * 100).toFixed(2);
  }
  return 0;
});

// Check if stock is below reorder level
productSchema.virtual("isLowStock").get(function() {
  return this.stock && this.stock.quantity <= this.stock.reorderLevel;
});

// Ensure virtuals are included in JSON output
productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });

module.exports = mongoose.model("Product", productSchema);
