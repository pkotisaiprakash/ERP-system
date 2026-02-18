const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  customerCode: {
    type: String,
    unique: true,
    uppercase: true
  },
  name: {
    type: String,
    required: [true, "Customer name is required"],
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
  billingAddress: {
    sameAsShipping: { type: Boolean, default: true },
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  taxNumber: String,
  paymentTerms: {
    type: String,
    enum: ["cod", "net15", "net30", "net45", "net60"],
    default: "net30"
  },
  creditLimit: {
    type: Number,
    default: 0
  },
  currentBalance: {
    type: Number,
    default: 0
  },
  notes: String,
  status: {
    type: String,
    enum: ["active", "inactive", "on-hold"],
    default: "active"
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

// Generate customer code before saving
customerSchema.pre("save", async function(next) {
  if (!this.customerCode) {
    const count = await mongoose.model("Customer").countDocuments();
    this.customerCode = `CUST${String(count + 1).padStart(5, "0")}`;
  }
  next();
});

module.exports = mongoose.model("Customer", customerSchema);
