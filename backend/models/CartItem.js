import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  cartItems: [
    {
      name: String,
      price: Number,
      image: String,
      quantity: Number,
    },
  ],
  total: { type: Number, required: true },
  date: { type: Date, default: Date.now },
});

const CartItem = mongoose.model("CartItem", cartItemSchema);
export default CartItem;
