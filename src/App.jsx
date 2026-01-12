import { useState } from "react";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Cart from "./components/Cart"; // Import Cart component

// Pages
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import Profile from "./Pages/Profile";
import Checkout from "./Pages/Checkout";
import AdminDashboard from "./Pages/AdminDashboard";
import ProductDetails from "./Pages/ProductDetails";
import CartPage from "./Pages/CartPage";
import OrderConfirmation from "./Pages/OrderConfirmation"; // NEW IMPORT
import NotFound from "./NotFound";
import AuthGuard from "./auth/AuthGuard";
import Products from "./components/Products";

const App = () => {
  const isAuthenticated = localStorage.getItem("token");
  const [search, setSearch] = useState("");

  return (
    <>
      {/* Navbar */}
      <Navbar setSearch={setSearch} />

      {/* Main Content with padding for fixed navbar */}
      <div style={{ paddingTop: '80px' }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home search={search} />} />
          <Route path="/home" element={<Home search={search} />} />
          <Route path="/products" element={<Products search={search} />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} /> {/* NEW ROUTE */}

          {/* Protected Routes */}
          <Route element={<AuthGuard isAuthenticated={isAuthenticated} />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>

          {/* 404 Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {/* Cart Offcanvas (Bootstrap) */}
      <div 
        className="offcanvas offcanvas-end" 
        tabIndex="-1" 
        id="cartOffcanvas"
        aria-labelledby="cartOffcanvasLabel"
      >
        <Cart />
      </div>

      {/* QuickView Offcanvas (if needed) - It's already in Home.jsx */}
      
      {/* Bootstrap Toast Container for notifications */}
      <div className="toast-container position-fixed bottom-0 end-0 p-3">
        <div id="liveToast" className="toast" role="alert" aria-live="assertive" aria-atomic="true">
          <div className="toast-header">
            <strong className="me-auto">MOLLIS-LUXE</strong>
            <small>Just now</small>
            <button type="button" className="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
          </div>
          <div className="toast-body">
            Item added to cart successfully!
          </div>
        </div>
      </div>
    </>
  );
};

export default App;