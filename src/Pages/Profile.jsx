import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    fullname: "",
    email: "",
    profilePicture: "",
    isAdmin: false,
    createdAt: ""
  });
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    // If not logged in → redirect
    if (!user || !token) {
      navigate("/login", { replace: true });
      return;
    }

    const fetchUserData = async () => {
      try {
        const response = await axios.get(
          `https://backend-sqn8.onrender.com/api/v1/get-user/${user.id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.data.status) {
          localStorage.clear();
          navigate("/login", { replace: true });
        } else {
          const userData = response.data.user;
          setUserData({
            firstName: userData.firstName,
            lastName: userData.lastName,
            fullname: userData.firstName + " " + userData.lastName,
            email: userData.email,
            profilePicture: userData.profilePicture || "https://via.placeholder.com/150",
            isAdmin: userData.isAdmin || false,
            createdAt: new Date(userData.createdAt).toLocaleDateString()
          });
          
          // Fetch user's orders
          try {
            const ordersResponse = await axios.get(
              "https://backend-sqn8.onrender.com/api/v1/orders",
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );
            setOrders(ordersResponse.data || []);
          } catch (orderError) {
            console.log("Could not fetch orders:", orderError);
          }
        }
      } catch (err) {
        console.log(err);
        localStorage.clear();
        navigate("/login", { replace: true });
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold" style={{ color: '#9333ea' }}>
          <i className="fas fa-user-circle me-2"></i>
          My Profile
        </h1>
        <p className="text-muted">Manage your account and view your orders</p>
      </div>

      <div className="row">
        {/* Left Side - Profile Card */}
        <div className="col-lg-4 mb-4">
          <div className="card border-0 shadow-lg" style={{ borderRadius: '15px' }}>
            <div className="card-body text-center p-4">
              {/* Profile Picture */}
              <div className="position-relative mb-4">
                <img
                  src={userData.profilePicture}
                  alt={userData.fullname}
                  className="rounded-circle border border-4"
                  style={{
                    width: '150px',
                    height: '150px',
                    objectFit: 'cover',
                    borderColor: '#9333ea !important'
                  }}
                />
                <button 
                  className="btn btn-sm position-absolute bottom-0 end-0"
                  style={{
                    backgroundColor: '#9333ea',
                    color: 'white',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px'
                  }}
                  title="Change photo"
                >
                  <i className="fas fa-camera"></i>
                </button>
              </div>

              {/* User Name */}
              <h3 className="fw-bold mb-1">{userData.fullname}</h3>
              <p className="text-muted mb-3">{userData.email}</p>
              
              {/* Admin Badge */}
              {userData.isAdmin && (
                <span className="badge mb-3" style={{
                  background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                  color: '#000',
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  fontWeight: '600'
                }}>
                  <i className="fas fa-crown me-1"></i>
                  ADMIN
                </span>
              )}

              {/* Member Since */}
              <div className="mt-4 pt-3 border-top">
                <p className="text-muted mb-1">
                  <i className="fas fa-calendar-alt me-2"></i>
                  Member since
                </p>
                <p className="fw-bold">{userData.createdAt}</p>
              </div>

              {/* Stats */}
              <div className="row mt-4">
                <div className="col-6 border-end">
                  <h4 className="fw-bold mb-1">{orders.length}</h4>
                  <small className="text-muted">Orders</small>
                </div>
                <div className="col-6">
                  <h4 className="fw-bold mb-1">
                    ${orders.reduce((sum, order) => sum + (order.total || 0), 0).toFixed(2)}
                  </h4>
                  <small className="text-muted">Total Spent</small>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card border-0 shadow-sm mt-4" style={{ borderRadius: '15px' }}>
            <div className="card-body">
              <h6 className="fw-bold mb-3">
                <i className="fas fa-bolt me-2" style={{ color: '#9333ea' }}></i>
                Quick Actions
              </h6>
              <div className="d-grid gap-2">
                <button className="btn btn-outline-dark text-start">
                  <i className="fas fa-shopping-cart me-2"></i>
                  My Orders
                </button>
                <button className="btn btn-outline-dark text-start">
                  <i className="fas fa-heart me-2"></i>
                  Wishlist
                </button>
                <button className="btn btn-outline-dark text-start">
                  <i className="fas fa-cog me-2"></i>
                  Account Settings
                </button>
                <button className="btn btn-outline-danger text-start">
                  <i className="fas fa-sign-out-alt me-2"></i>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Details & Orders */}
        <div className="col-lg-8">
          {/* Tabs */}
          <ul className="nav nav-tabs border-0 mb-4">
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "profile" ? "active" : ""}`}
                onClick={() => setActiveTab("profile")}
                style={{
                  border: activeTab === "profile" ? "none" : "1px solid rgba(147, 51, 234, 0.2)",
                  backgroundColor: activeTab === "profile" ? '#9333ea' : 'transparent',
                  color: activeTab === "profile" ? 'white' : '#9333ea',
                  borderRadius: '8px 8px 0 0',
                  marginRight: '5px'
                }}
              >
                <i className="fas fa-user me-2"></i>
                Profile Details
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "orders" ? "active" : ""}`}
                onClick={() => setActiveTab("orders")}
                style={{
                  border: activeTab === "orders" ? "none" : "1px solid rgba(147, 51, 234, 0.2)",
                  backgroundColor: activeTab === "orders" ? '#9333ea' : 'transparent',
                  color: activeTab === "orders" ? 'white' : '#9333ea',
                  borderRadius: '8px 8px 0 0',
                  marginRight: '5px'
                }}
              >
                <i className="fas fa-receipt me-2"></i>
                My Orders ({orders.length})
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "security" ? "active" : ""}`}
                onClick={() => setActiveTab("security")}
                style={{
                  border: activeTab === "security" ? "none" : "1px solid rgba(147, 51, 234, 0.2)",
                  backgroundColor: activeTab === "security" ? '#9333ea' : 'transparent',
                  color: activeTab === "security" ? 'white' : '#9333ea',
                  borderRadius: '8px 8px 0 0'
                }}
              >
                <i className="fas fa-shield-alt me-2"></i>
                Security
              </button>
            </li>
          </ul>

          {/* Profile Details Tab */}
          {activeTab === "profile" && (
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4" style={{ color: '#9333ea' }}>
                  <i className="fas fa-id-card me-2"></i>
                  Personal Information
                </h4>
                
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">First Name</label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent">
                        <i className="fas fa-user" style={{ color: '#9333ea' }}></i>
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        value={userData.firstName}
                        readOnly
                        style={{ backgroundColor: 'rgba(147, 51, 234, 0.05)' }}
                      />
                    </div>
                  </div>
                  
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Last Name</label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent">
                        <i className="fas fa-user" style={{ color: '#9333ea' }}></i>
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        value={userData.lastName}
                        readOnly
                        style={{ backgroundColor: 'rgba(147, 51, 234, 0.05)' }}
                      />
                    </div>
                  </div>
                  
                  <div className="col-12 mb-3">
                    <label className="form-label fw-bold">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent">
                        <i className="fas fa-envelope" style={{ color: '#9333ea' }}></i>
                      </span>
                      <input
                        type="email"
                        className="form-control"
                        value={userData.email}
                        readOnly
                        style={{ backgroundColor: 'rgba(147, 51, 234, 0.05)' }}
                      />
                    </div>
                  </div>
                  
                  <div className="col-12 mb-3">
                    <label className="form-label fw-bold">Account Type</label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent">
                        <i className="fas fa-user-tag" style={{ color: '#9333ea' }}></i>
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        value={userData.isAdmin ? "Administrator" : "Premium Member"}
                        readOnly
                        style={{ backgroundColor: 'rgba(147, 51, 234, 0.05)' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-top">
                  <button className="btn" style={{
                    background: 'linear-gradient(135deg, #9333ea 0%, #7c3aed 100%)',
                    border: 'none',
                    color: 'white',
                    padding: '0.75rem 2rem'
                  }}>
                    <i className="fas fa-edit me-2"></i>
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4" style={{ color: '#9333ea' }}>
                  <i className="fas fa-history me-2"></i>
                  Order History
                </h4>
                
                {orders.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="fas fa-shopping-bag fa-4x text-muted mb-4"></i>
                    <h5 className="fw-bold mb-3">No orders yet</h5>
                    <p className="text-muted mb-4">Start shopping to see your orders here</p>
                    <button 
                      className="btn btn-dark"
                      onClick={() => navigate("/")}
                    >
                      <i className="fas fa-shopping-cart me-2"></i>
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Date</th>
                          <th>Items</th>
                          <th>Total</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => (
                          <tr key={order._id}>
                            <td>
                              <small className="text-muted">{order._id?.substring(0, 8)}...</small>
                            </td>
                            <td>
                              {new Date(order.createdAt).toLocaleDateString()}
                            </td>
                            <td>{order.cart?.length || 0}</td>
                            <td className="fw-bold">${order.total?.toFixed(2)}</td>
                            <td>
                              <span className={`badge ${order.status === 'pending' ? 'bg-warning' : 'bg-success'}`}>
                                {order.status}
                              </span>
                            </td>
                            <td>
                              <button className="btn btn-sm btn-outline-dark">
                                <i className="fas fa-eye"></i>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4" style={{ color: '#9333ea' }}>
                  <i className="fas fa-shield-alt me-2"></i>
                  Security Settings
                </h4>
                
                <div className="alert alert-info border-0 mb-4">
                  <i className="fas fa-info-circle me-2"></i>
                  Manage your account security and privacy settings
                </div>
                
                <div className="mb-4">
                  <h6 className="fw-bold mb-3">Change Password</h6>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <input
                        type="password"
                        className="form-control"
                        placeholder="Current Password"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <input
                        type="password"
                        className="form-control"
                        placeholder="New Password"
                      />
                    </div>
                  </div>
                  <button className="btn btn-dark">
                    <i className="fas fa-key me-2"></i>
                    Update Password
                  </button>
                </div>
                
                <div className="border-top pt-4">
                  <h6 className="fw-bold mb-3">Two-Factor Authentication</h6>
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="twoFactorSwitch"
                      style={{ transform: 'scale(1.3)' }}
                    />
                    <label className="form-check-label ms-3" htmlFor="twoFactorSwitch">
                      Enable two-factor authentication for extra security
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;