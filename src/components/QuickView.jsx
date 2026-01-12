import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart as addToCartAction } from "../redux/appSlice"; // Rename import

const QuickView = ({ product, close }) => {
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => { // Rename local function
    dispatch(
      addToCartAction({ product, quantity: qty }) // Use renamed import
    );
    close();
  };

  return (
    <div
      className="offcanvas offcanvas-end show"
      style={{
        visibility: "visible",
        background: "#fff",
        width: "400px",
        boxShadow: "-5px 0 30px rgba(0,0,0,0.1)",
      }}
    >
      {/* Header */}
      <div className="offcanvas-header border-bottom">
        <h5 className="fw-bold">MOLLIS-LUXE</h5>
        <button className="btn-close" onClick={close}></button>
      </div>

      {/* Body */}
      <div className="offcanvas-body d-flex flex-column">
        <img
          src={product.productImage}
          alt={product.productName}
          className="img-fluid mb-4"
          style={{ height: "320px", objectFit: "cover", borderRadius: "10px" }}
        />

        <h4 className="fw-bold">{product.productName}</h4>
        <h5 className="text-muted mb-3">${product.productPrice}</h5>

        <p className="text-muted">
          Crafted for elegance. Designed for distinction. This exclusive
          Mollis-Luxe piece elevates your presence.
        </p>

        {/* Quantity */}
        <div className="d-flex align-items-center my-3">
          <button
            className="btn btn-outline-dark"
            onClick={() => qty > 1 && setQty(qty - 1)}
          >
            −
          </button>
          <span className="mx-3 fw-bold">{qty}</span>
          <button
            className="btn btn-outline-dark"
            onClick={() => setQty(qty + 1)}
          >
            +
          </button>
        </div>

        {/* Add to Cart */}
        <button
          className="btn btn-dark w-100 mt-auto"
          onClick={handleAddToCart} // Use renamed function
        >
          Add to Cart — ${product.productPrice * qty}
        </button>
      </div>
    </div>
  );
};

export default QuickView;