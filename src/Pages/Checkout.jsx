import React from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { 
  selectCartItems, 
  selectCartTotal,
  clearCart 
} from "../redux/appSlice";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartTotal);
  const taxRate = 0.08; // 8% tax
  const shipping = 0; // Free shipping
  const tax = subtotal * taxRate;
  const total = subtotal + tax + shipping;

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const submitOrder = async () => {
    try {
      console.log("🛒 Starting order submission...");
      
      if (!user || !token) {
        alert("Please login before placing an order");
        navigate("/login");
        return;
      }

      if (cart.length === 0) {
        alert("Your cart is empty");
        return;
      }

      const orderData = {
        fullname: user.fullname,
        email: user.email,
        cart: cart.map(item => ({
          productId: item._id,
          productName: item.productName,
          productPrice: item.productPrice,
          productImage: item.productImage,
          qty: item.qty
        })),
        subtotal: subtotal.toFixed(2),
        tax: tax.toFixed(2),
        shipping: shipping.toFixed(2),
        total: total.toFixed(2),
        shippingAddress: "To be confirmed",
        paymentMethod: "Direct Bank Transfer"
      };

      console.log("📤 Submitting order:", orderData);

      const response = await axios.post(
        "https://backend-sqn8.onrender.com/api/v1/order",
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("✅ Order response:", response.data);

      if (response.data.status) {
        // Save order ID to localStorage for confirmation page
        if (response.data.orderId) {
          localStorage.setItem("lastOrderId", response.data.orderId);
        } else {
          // Generate a temporary order ID if backend doesn't provide one
          localStorage.setItem("lastOrderId", `MOLLIS-${Date.now()}`);
        }
        
        // Save order details for confirmation page
        localStorage.setItem("lastOrderDetails", JSON.stringify({
          orderId: response.data.orderId || `MOLLIS-${Date.now()}`,
          total: total.toFixed(2),
          items: cart.length,
          date: new Date().toISOString()
        }));
        
        console.log("🧹 Clearing cart after successful order...");
        
        // Clear cart after successful order
        dispatch(clearCart());
        
        console.log("🔄 Redirecting to confirmation page...");
        
        // Redirect to confirmation page
        navigate("/order-confirmation");
        
      } else {
        alert("❌ Order failed: " + response.data.message);
      }
    } catch (error) {
      console.error("❌ Order error:", error);
      
      // More detailed error message
      let errorMessage = "Order failed. Please try again.";
      if (error.response) {
        errorMessage = error.response.data?.message || `Server error: ${error.response.status}`;
        console.error("Server response:", error.response.data);
      } else if (error.request) {
        errorMessage = "No response from server. Please check your connection.";
      } else {
        errorMessage = error.message;
      }
      
      alert("❌ " + errorMessage);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container mt-5">
        <div className="card border-0 shadow-sm mx-auto" style={{ maxWidth: '500px' }}>
          <div className="card-body text-center py-5">
            <i className="fas fa-shopping-bag fa-4x text-muted mb-4"></i>
            <h3 className="fw-bold mb-3">Your Cart is Empty</h3>
            <p className="text-muted mb-4">
              Add some luxury items to proceed to checkout
            </p>
            <button 
              className="btn btn-dark px-4"
              onClick={() => navigate("/")}
            >
              <i className="fas fa-arrow-left me-2"></i>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body">
              <h2 className="fw-bold mb-4" style={{ color: '#9333ea' }}>
                <i className="fas fa-check-circle me-2" style={{ color: '#9333ea' }}></i>
                MOLLIS-LUXE Checkout
              </h2>
              
              {/* Order Summary */}
              <div className="mb-4">
                <h5 className="fw-bold mb-3">Order Summary</h5>
                {cart.map((item) => (
                  <div key={item._id} className="d-flex justify-content-between border-bottom py-3">
                    <div className="d-flex align-items-center">
                      <img 
                        src={item.productImage} 
                        alt={item.productName}
                        className="rounded me-3"
                        style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                      />
                      <div>
                        <h6 className="fw-bold mb-1">{item.productName}</h6>
                        <small className="text-muted">Qty: {item.qty}</small>
                      </div>
                    </div>
                    <div className="text-end">
                      <p className="fw-bold mb-1">${(item.productPrice * item.qty).toFixed(2)}</p>
                      <small className="text-muted">${item.productPrice} each</small>
                    </div>
                  </div>
                ))}
              </div>

              {/* Customer Info */}
              <div className="mb-4">
                <h5 className="fw-bold mb-3">Customer Information</h5>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Full Name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={user?.fullname || ""}
                      readOnly
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      value={user?.email || ""}
                      readOnly
                    />
                  </div>
                </div>
                <div className="alert alert-info border-0" style={{ backgroundColor: 'rgba(147, 51, 234, 0.1)' }}>
                  <i className="fas fa-info-circle me-2" style={{ color: '#9333ea' }}></i>
                  Our team will contact you for shipping details and payment arrangement.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Total & Payment */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm sticky-top" style={{ top: '20px', border: '1px solid rgba(147, 51, 234, 0.2)' }}>
            <div className="card-body">
              <h5 className="fw-bold mb-4" style={{ color: '#9333ea' }}>Order Total</h5>
              
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span className="text-success">FREE</span>
              </div>
              
              <div className="d-flex justify-content-between mb-3">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold fs-5">Total</span>
                <span className="fw-bold fs-4" style={{ color: '#9333ea' }}>${total.toFixed(2)}</span>
              </div>

              {/* Payment Info */}
              <div className="mb-4">
                <h6 className="fw-bold mb-3">Payment Method</h6>
                <div className="form-check mb-2">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name="paymentMethod" 
                    id="bankTransfer" 
                    defaultChecked
                    style={{ borderColor: '#9333ea' }}
                  />
                  <label className="form-check-label" htmlFor="bankTransfer">
                    Direct Bank Transfer
                  </label>
                </div>
                <div className="form-check mb-2">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name="paymentMethod" 
                    id="payOnDelivery" 
                    style={{ borderColor: '#9333ea' }}
                  />
                  <label className="form-check-label" htmlFor="payOnDelivery">
                    Pay on Delivery
                  </label>
                </div>
              </div>

              {/* Terms */}
              <div className="alert alert-warning border-0 small mb-4" style={{ backgroundColor: 'rgba(255, 193, 7, 0.1)' }}>
                <i className="fas fa-exclamation-triangle me-2"></i>
                By placing this order, you agree to our terms and conditions. 
                A Mollis-Luxe representative will contact you within 24 hours.
              </div>

              {/* Submit Button */}
              <button
                className="btn w-100 py-3"
                onClick={submitOrder}
                style={{
                  background: 'linear-gradient(135deg, #9333ea 0%, #7c3aed 100%)',
                  border: 'none',
                  color: 'white',
                  fontWeight: '600'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(147, 51, 234, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <i className="fas fa-paper-plane me-2"></i>
                Place Order
              </button>

              <div className="text-center mt-3">
                <small className="text-muted">
                  <i className="fas fa-shield-alt me-1"></i>
                  Secure checkout · 256-bit SSL encryption
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;