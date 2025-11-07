import React from "react";

function Product({ product }) {
  return (
    <div className="col">
      <div className="card shadow-sm">
        <img
          className="bd-placeholder-img card-img-top"
          src={product.thumbnail}
          alt={product.title}
        />
        <div className="card-body">
          <p className="card-title">{product.title}</p>
          <p className="card-text">{product.price}</p>
          <div className="d-flex justify-content-between align-items-center">
            <div className="btn-group">
              <button type="button" className="btn btn-sm btn-outline-secondary">
                Ajouter au panier
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;
