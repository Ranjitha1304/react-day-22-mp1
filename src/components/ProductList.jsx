import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../features/cartSlice";

const products = [
  { id: 1, name: "Apple", price: 50 },
  { id: 2, name: "Banana", price: 20 },
  { id: 3, name: "Orange", price: 30 },
];

function ProductList() {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>🛒 Products</h2>
      {products.map((product) => (
        <div key={product.id} style={{ margin: "10px" }}>
          {product.name} - ₹{product.price}
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => dispatch(addItem(product))}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
