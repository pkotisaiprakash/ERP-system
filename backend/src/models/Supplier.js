const mongoose = require("mongoose");

const supplierSchema = new mongoose.Schema({
  supplierCode: {
    type: String,
    unique: true,
    uppercase: true
  },
  name: {
    type: String,
    required: [true, "Supplier name is required"],
    trim: true,
    maxlength: [200, "Name cannot exceed 200 characters"]
  },
  email: {
    type: String,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: [true, "Phone number is required"],
    trim: true
  },
  alternatePhone: String,
  contactPerson: String,
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: { type: String, default: "India" }
  },
  taxNumber: String,
  paymentTerms: {
    type: String,
    enum: ["cod", "net15", "net30", "net45", "net60"],
    default: "net30"
  },
  bankDetails: {
    bankName: String,
    accountNumber: String,
    ifscCode: String,
    branch: String
  },
  notes: String,
  status: {
    type: String,
    enum: ["active", "inactive", "on-hold"],
    default: "active"
  },
  rating: {
    type: Number,
    min: 1,
    max: 5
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

// Generate supplier code before saving
supplierSchema.pre("save", async function(next) {
  if (!this.supplierCode) {
    const count = await mongoose.model("Supplier").countDocuments();
    this.supplierCode = `SUP${String(count + 1).padStart(5, "0")}`;
  }
  next();
});

module.exports = mongoose.model("Supplier", supplierSchema);
