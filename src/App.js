
import React from "react";
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Product from "./compenent/Product";
import Products from "./compenent/Products";
import ProductDetail from "./compenent/ProductDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Products />} />
      <Route path="/product/:id" element={<ProductDetail />} />
    </Routes>
  );
}

export default App;



