import React from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>🛒 Shopping Cart (Redux)</h1>
      <ProductList />
      <Cart />
    </div>
  );
}

export default App;
