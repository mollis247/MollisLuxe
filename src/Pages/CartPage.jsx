import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  updateCartQuantity,
  clearCart
} from "../redux/appSlice";

const CartPage = () => {
  const dispatch = useDispatch();
  const cart = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = !!localStorage.getItem("token");

  const handleRemoveItem = (productId) => {
    if (window.confirm("Remove this item from cart?")) {
      dispatch(removeFromCart(productId));
    }
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity >= 1) {
      dispatch(updateCartQuantity({ productId, quantity: newQuantity }));
    }
  };

  const handleClearCart = () => {
    if (window.confirm("Clear all items from cart?")) {
      dispatch(clearCart());
    }
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      alert("Please login to proceed to checkout");
      return;
    }
    // Proceed to checkout
  };

  if (cart.length === 0) {
    return (
      <div className="container mt-5 text-center py-5">
        <div className="card border-0 shadow-sm mx-auto" style={{ maxWidth: '400px' }}>
          <div className="card-body py-5">
            <i className="fas fa-shopping-cart fa-4x text-muted mb-4"></i>
            <h3 className="fw-bold mb-3">Your Cart is Empty</h3>
            <p className="text-muted mb-4">
              {isLoggedIn
                ? `Hi ${user?.fullname?.split(' ')[0]}, your cart is waiting for luxury items!`
                : "Add some luxury items to get started"}
            </p>
            <Link to="/" className="btn btn-dark px-4">
              <i className="fas fa-arrow-left me-2"></i>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-lg-8">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold">
              <i className="fas fa-shopping-cart me-2"></i>
              Your Shopping Cart
            </h2>
            <span className="badge bg-dark fs-6">{cart.length} items</span>
          </div>

          {/* Cart Items */}
          <div className="card border-0 shadow-sm">
            <div className="card-body p-0">
              {cart.map((item) => (
                <div key={item._id} className="p-4 border-bottom">
                  <div className="row align-items-center">
                    {/* Product Image */}
                    <div className="col-md-2">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="img-fluid rounded"
                        style={{ height: '100px', objectFit: 'cover' }}
                      />
                    </div>

                    {/* Product Details */}
                    <div className="col-md-4">
                      <h6 className="fw-bold mb-1">{item.productName}</h6>
                      <p className="text-muted mb-0">SKU: {item._id?.substring(0, 8)}</p>
                      <p className="fw-bold text-primary mb-0">${item.productPrice}</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="col-md-3">
                      <div className="d-flex align-items-center">
                        <button
                          className="btn btn-outline-dark btn-sm"
                          onClick={() => handleQuantityChange(item._id, item.qty - 1)}
                          disabled={item.qty <= 1}
                        >
                          −
                        </button>
                        <span className="mx-3 fw-bold">{item.qty}</span>
                        <button
                          className="btn btn-outline-dark btn-sm"
                          onClick={() => handleQuantityChange(item._id, item.qty + 1)}
                        >
                          +
                        </button>
                      </div>
                      <small className="text-muted d-block mt-1">
                        ${(item.productPrice * item.qty).toFixed(2)} total
                      </small>
                    </div>

                    {/* Remove Button */}
                    <div className="col-md-3 text-end">
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleRemoveItem(item._id)}
                      >
                        <i className="fas fa-trash me-1"></i>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="d-flex justify-content-between mt-4">
            <Link to="/" className="btn btn-outline-dark">
              <i className="fas fa-arrow-left me-2"></i>
              Continue Shopping
            </Link>
            <button
              className="btn btn-outline-danger"
              onClick={handleClearCart}
            >
              <i className="fas fa-trash me-2"></i>
              Clear Cart
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-lg-4 mt-4 mt-lg-0">
          <div className="card border-0 shadow-sm sticky-top" style={{ top: '20px' }}>
            <div className="card-body">
              <h5 className="fw-bold mb-4">Order Summary</h5>

              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal ({cart.length} items)</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span className="text-success">FREE</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span>Tax</span>
                <span>${(total * 0.08).toFixed(2)}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold">Total</span>
                <span className="fw-bold fs-5 text-primary">
                  ${(total * 1.08).toFixed(2)}
                </span>
              </div>

              {!isLoggedIn ? (
                <div className="alert alert-warning mb-4">
                  <i className="fas fa-info-circle me-2"></i>
                  <Link to="/login" className="alert-link">Login</Link> to proceed with checkout
                </div>
              ) : (
                <div className="alert alert-success mb-4">
                  <i className="fas fa-check-circle me-2"></i>
                  Cart saved to <strong>{user?.fullname}</strong>
                </div>
              )}

              <Link
                to={isLoggedIn ? "/checkout" : "/login"}
                className="btn btn-dark w-100 py-3"
                onClick={isLoggedIn ? handleCheckout : undefined}
              >
                <i className="fas fa-lock me-2"></i>
                {isLoggedIn ? "Proceed to Checkout" : "Login to Checkout"}
              </Link>

              <div className="text-center mt-3">
                <small className="text-muted">
                  <i className="fas fa-shield-alt me-1"></i>
                  Secure checkout · 256-bit encryption
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;