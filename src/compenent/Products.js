import React from "react";
import Product from "./Product";
import { Link } from "react-router-dom";
import { products } from "./data";

function Products() {
  return (
    <div className="container mt-4">
      <h2>Ordinateurs portables</h2>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {products.map((p) => (
          <Link key={p.id} to={`/product/${p.id}`} style={{ textDecoration: "none", color: "inherit" }}>
            <Product product={p} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Products;
