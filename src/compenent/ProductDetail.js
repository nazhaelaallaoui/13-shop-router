import React from "react";
import { useParams } from "react-router-dom";
import { products } from "./data";

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Produit non trouvé</h2>;

  return (
    <div className="container mt-5">
      <h2>{product.title}</h2>
      <img src={product.thumbnail} alt={product.title} className="img-fluid" />
      <p className="mt-3">{product.description}</p>
      <p className="fw-bold">{product.price}</p>
    </div>
  );
}

export default ProductDetail;
