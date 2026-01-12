import React from "react";
import { Link } from "react-router-dom";

const OrderConfirmation = () => {
  const orderId = localStorage.getItem("lastOrderId") || "MOLLIS-" + Date.now();

  return (
    <div className="container mt-5">
      <div className="card border-0 shadow-lg mx-auto" style={{ maxWidth: '600px' }}>
        <div className="card-body text-center p-5">
          <div className="mb-4">
            <i className="fas fa-check-circle fa-5x text-success"></i>
          </div>
          
          <h1 className="fw-bold mb-3">Order Confirmed!</h1>
          <p className="text-muted mb-4">
            Thank you for your purchase. Your order has been received.
          </p>
          
          <div className="card bg-light border-0 mb-4">
            <div className="card-body">
              <h5 className="fw-bold">Order Details</h5>
              <p className="mb-1">Order ID: <strong>{orderId}</strong></p>
              <p className="mb-1">Date: <strong>{new Date().toLocaleDateString()}</strong></p>
              <p className="mb-0">Status: <span className="badge bg-success">Pending</span></p>
            </div>
          </div>
          
          <div className="alert alert-info mb-4">
            <i className="fas fa-info-circle me-2"></i>
            A Mollis-Luxe representative will contact you within 24 hours for shipping details and payment arrangement.
          </div>
          
          <div className="d-flex gap-3 justify-content-center">
            <Link to="/" className="btn btn-dark px-4">
              <i className="fas fa-home me-2"></i>
              Back to Home
            </Link>
            <Link to="/orders" className="btn btn-outline-dark px-4">
              <i className="fas fa-receipt me-2"></i>
              View Orders
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;