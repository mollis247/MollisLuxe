import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { 
  removeFromCart, 
  updateCartQuantity,
  selectCartItems,
  selectCartTotal,
  selectCartItemCount
} from "../redux/appSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();
  const cart = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const itemCount = useSelector(selectCartItemCount);
  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = !!localStorage.getItem("token");

  const handleRemoveItem = (productId) => {
    dispatch(removeFromCart(productId));
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity >= 1) {
      dispatch(updateCartQuantity({ productId, quantity: newQuantity }));
    }
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      alert("Please login to proceed to checkout");
      // You could redirect to login page here
      // navigate("/login");
      return;
    }
    // Close offcanvas and proceed to checkout
    const offcanvas = document.getElementById('cartOffcanvas');
    const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
    bsOffcanvas?.hide();
  };

  return (
    <>
      {/* Header */}
      <div className="offcanvas-header border-bottom">
        <h5 className="fw-bold">
          🛒 Your Cart 
          <span className="badge bg-danger ms-2">{itemCount} items</span>
        </h5>
        <button 
          type="button" 
          className="btn-close" 
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>

      {/* Body */}
      <div className="offcanvas-body d-flex flex-column">
        {cart.length === 0 ? (
          <div className="text-center my-5">
            <i className="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
            <p className="text-muted">Your cart is empty</p>
            <Link 
              to="/" 
              className="btn btn-outline-dark"
              data-bs-dismiss="offcanvas"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items flex-grow-1" style={{ overflowY: 'auto' }}>
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="d-flex align-items-center mb-3 border-bottom pb-3"
                >
                  {/* Product Image */}
                  <div className="position-relative">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="rounded"
                      style={{
                        width: "70px",
                        height: "70px",
                        objectFit: "cover",
                      }}
                    />
                    <span className="badge bg-dark position-absolute top-0 start-100 translate-middle">
                      {item.qty}
                    </span>
                  </div>

                  {/* Product Info */}
                  <div className="ms-3 flex-grow-1">
                    <h6 className="fw-bold mb-1 text-truncate" style={{ maxWidth: '200px' }}>
                      {item.productName}
                    </h6>
                    <p className="mb-1 fw-bold">${item.productPrice}</p>
                    
                    {/* Quantity Controls */}
                    <div className="d-flex align-items-center mt-2">
                      <button
                        className="btn btn-sm btn-outline-dark"
                        onClick={() => handleQuantityChange(item._id, item.qty - 1)}
                        disabled={item.qty <= 1}
                      >
                        −
                      </button>
                      <span className="mx-2 fw-bold">{item.qty}</span>
                      <button
                        className="btn btn-sm btn-outline-dark"
                        onClick={() => handleQuantityChange(item._id, item.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    className="btn btn-sm btn-outline-danger ms-2"
                    onClick={() => handleRemoveItem(item._id)}
                    title="Remove item"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="mt-auto border-top pt-3">
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>${total.toLocaleString()}</span>
              </div>
              
              {!isLoggedIn && (
                <div className="alert alert-warning py-2 small mb-3">
                  <i className="fas fa-info-circle me-1"></i>
                  <Link to="/login" className="alert-link">Login</Link> to save your cart
                </div>
              )}

              <div className="d-flex gap-2">
                <Link 
                  to="/cart" 
                  className="btn btn-outline-dark flex-grow-1"
                  data-bs-dismiss="offcanvas"
                >
                  View Full Cart
                </Link>
                
                <button 
                  className="btn btn-dark flex-grow-1"
                  onClick={handleCheckout}
                >
                  {isLoggedIn ? "Checkout" : "Login to Checkout"}
                </button>
              </div>

              {/* Cart Status */}
              <div className="mt-3 small text-muted">
                <i className="fas fa-user me-1"></i>
                {isLoggedIn ? (
                  <span>Cart saved to <strong>{user?.fullname || "your account"}</strong></span>
                ) : (
                  <span>Cart saved as guest</span>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Cart;