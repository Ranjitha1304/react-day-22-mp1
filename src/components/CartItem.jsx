import React from "react";
import { useDispatch } from "react-redux";
import {
  removeItem,
  increaseQuantity,
  decreaseQuantity,
} from "../features/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div style={{ margin: "10px", borderBottom: "1px solid gray" }}>
      <p>
        {item.name} - ₹{item.price} × {item.quantity} = ₹
        {item.price * item.quantity}
      </p>
      <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
      <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
      <button onClick={() => dispatch(removeItem(item.id))}>Remove</button>
    </div>
  );
}

export default CartItem;
