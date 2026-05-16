import mongoose from "mongoose";

const sizeBreakdownSchema = new mongoose.Schema(
  {
    size: {
      type: String,
      enum: ["XS", "S", "M", "L", "XL", "XXL"],
      required: true,
    },
    quantity: {
      type: Number,
      min: 0,
      default: 0,
    },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    customer: {
      name: String,
      email: {
        type: String,
        trim: true,
        lowercase: true,
      },
      company: String,
    },
    design: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Design",
    },
    sizes: [sizeBreakdownSchema],
    estimatedTotal: {
      amount: {
        type: Number,
        default: 0,
      },
      currency: {
        type: String,
        default: "USD",
      },
    },
    status: {
      type: String,
      enum: ["draft", "quote_requested", "approved", "in_production", "completed"],
      default: "draft",
    },
    productionPackage: {
      requested: {
        type: Boolean,
        default: false,
      },
      approved: {
        type: Boolean,
        default: false,
      },
      depositPaid: {
        type: Boolean,
        default: false,
      },
    },
  },
  {
    timestamps: true,
  },
);

export const Order = mongoose.model("Order", orderSchema);
