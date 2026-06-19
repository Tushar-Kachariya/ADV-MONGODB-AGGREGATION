import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,

    category: String,

    brand: String,

    price: Number,

    quantity: Number,

    rating: Number,

    city: String,

    stock: Boolean
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Product", productSchema);