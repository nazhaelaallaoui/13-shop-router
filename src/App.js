import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Product from "./compenent/Product";
import Products from "./compenent/Products";
import ProductDetail from "./compenent/ProductDetail";
import TodoList from "./compenent/Todo";
import  DetailUser from "./compenent/UserFinder";




   


function App() {
  return (
    // <BrowserRouter>
    //   <div>
    //     <Routes>
    //       <Route path="/" element={<Products />} />
    //       <Route path="/product/:id" element={<ProductDetail />} />
    //     </Routes>

    //     <hr />

    //     <div style={{ padding: "20px" }}>
    //       <TodoList />
    //     </div>
    //   </div>
    // </BrowserRouter>);
 
    <>
      <TodoList />
      <DetailUser />
    </>
  );
}



export default App;
