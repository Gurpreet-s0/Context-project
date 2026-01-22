import React from "react";
import Home from "./Pages/Home";
import { Routes, Route } from "react-router-dom";
import Product from "./Pages/Product";
import ProductDetails from "./Pages/ProductDetails";
import './index.css'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
    </div>
  );
};

export default App;
