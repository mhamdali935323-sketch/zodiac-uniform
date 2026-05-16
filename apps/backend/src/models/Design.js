import mongoose from "mongoose";

const designSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    uniformType: {
      type: String,
      required: true,
    },
    previewImageKey: {
      type: String,
      default: null,
    },
    protectedSourceKey: {
      type: String,
      default: null,
      select: false,
    },
    createdByEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Design = mongoose.model("Design", designSchema);
