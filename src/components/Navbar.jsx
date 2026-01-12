import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import { selectCartItemCount } from "../redux/appSlice";

const Navbar = ({ setSearch }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const cartItemCount = useSelector(selectCartItemCount);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    setSearch(value);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar navbar-expand-lg fixed-top" 
         style={{
           backgroundColor: 'rgba(0, 0, 0, 0.85)',
           backdropFilter: 'blur(10px)',
           borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
           transition: 'all 0.3s ease',
           padding: '1rem 0'
         }}
         onMouseEnter={(e) => {
           e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
         }}
         onMouseLeave={(e) => {
           e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.85)';
         }}>
      
      <div className="container-fluid px-4">
        
        {/* Brand Logo */}
        <Link className="navbar-brand fw-bold fs-3" to="/" style={{ color: 'white' }}>
          <span style={{ 
            background: 'linear-gradient(135deg, #ffffff 0%, #cccccc 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: '800'
          }}>
            MOLLIS-LUXE
          </span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          style={{ 
            color: 'white',
            fontSize: '1.5rem'
          }}
        >
          <i className={`fas fa-${isMenuOpen ? 'times' : 'bars'}`}></i>
        </button>

        {/* Navbar Content */}
        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
          
          {/* Search Bar - Centered */}
          <div className="mx-auto my-3 my-lg-0" style={{ maxWidth: '500px', width: '100%' }}>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0" style={{ 
                color: 'white',
                borderColor: 'rgba(255, 255, 255, 0.3)'
              }}>
                <i className="fas fa-search"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Search luxury fashion..."
                value={query}
                onChange={handleSearch}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  color: 'white'
                }}
              />
            </div>
          </div>

          {/* Navigation Links */}
          <ul className="navbar-nav ms-auto align-items-center">
            
            {/* Home Link */}
            <li className="nav-item mx-2">
              <Link 
                to="/" 
                className="nav-link position-relative"
                style={{ 
                  color: 'white',
                  fontWeight: '500',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#f8f9fa';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = 'white';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <i className="fas fa-home me-1"></i>
                Home
              </Link>
            </li>

            {/* Products Link */}
            <li className="nav-item mx-2">
              <Link 
                to="/products" 
                className="nav-link"
                style={{ 
                  color: 'white',
                  fontWeight: '500',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#f8f9fa';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = 'white';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <i className="fas fa-tshirt me-1"></i>
                Collection
              </Link>
            </li>

            {/* Cart Button */}
            <li className="nav-item mx-2">
              <button
                className="btn position-relative p-2"
                data-bs-toggle="offcanvas"
                data-bs-target="#cartOffcanvas"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '8px',
                  color: 'white',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <i className="fas fa-shopping-bag"></i>
                {cartItemCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                        style={{
                          backgroundColor: '#dc3545',
                          color: 'white',
                          fontSize: '0.7rem',
                          padding: '0.25rem 0.5rem',
                          minWidth: '1.5rem'
                        }}>
                    {cartItemCount}
                  </span>
                )}
              </button>
            </li>

            {/* User Section */}
            {!token ? (
              // NOT LOGGED IN
              <>
                <li className="nav-item mx-2">
                  <Link 
                    to="/login" 
                    className="btn"
                    style={{
                      background: 'transparent',
                      border: '1px solid white',
                      color: 'white',
                      borderRadius: '8px',
                      padding: '0.5rem 1.5rem',
                      fontWeight: '500',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'white';
                      e.target.style.color = 'black';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'transparent';
                      e.target.style.color = 'white';
                    }}
                  >
                    <i className="fas fa-sign-in-alt me-1"></i>
                    Login
                  </Link>
                </li>
                <li className="nav-item mx-2">
                  <Link 
                    to="/signup" 
                    className="btn"
                    style={{
                      background: 'white',
                      border: 'none',
                      color: 'black',
                      borderRadius: '8px',
                      padding: '0.5rem 1.5rem',
                      fontWeight: '500',
                      transition: 'all 0.3s',
                      boxShadow: '0 4px 15px rgba(255, 255, 255, 0.2)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 6px 20px rgba(255, 255, 255, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(255, 255, 255, 0.2)';
                    }}
                  >
                    <i className="fas fa-user-plus me-1"></i>
                    Sign Up
                  </Link>
                </li>
              </>
            ) : (
              // LOGGED IN
              <>
                {/* Profile Dropdown */}
                <li className="nav-item dropdown mx-2">
                  <a
                    className="nav-link dropdown-toggle d-flex align-items-center"
                    href="#"
                    id="userDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ 
                      color: 'white',
                      fontWeight: '500'
                    }}
                  >
                    <div className="me-2" style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #ffffff 0%, #cccccc 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'black',
                      fontSize: '1rem',
                      fontWeight: 'bold'
                    }}>
                      {user?.fullname?.charAt(0) || 'U'}
                    </div>
                    <span>{user?.fullname?.split(' ')[0] || 'Profile'}</span>
                  </a>
                  <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg" 
                      style={{ 
                        backgroundColor: 'rgba(0, 0, 0, 0.95)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                      }}>
                    <li>
                      <Link className="dropdown-item" to="/profile" style={{ color: 'white' }}>
                        <i className="fas fa-user-circle me-2"></i>
                        My Profile
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/cart" style={{ color: 'white' }}>
                        <i className="fas fa-shopping-cart me-2"></i>
                        My Cart
                      </Link>
                    </li>
                    {user?.isAdmin && (
                      <li>
                        <Link className="dropdown-item" to="/admin" style={{ color: 'white' }}>
                          <i className="fas fa-crown me-2"></i>
                          Admin Dashboard
                        </Link>
                      </li>
                    )}
                    <li><hr className="dropdown-divider" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }} /></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={logout}>
                        <i className="fas fa-sign-out-alt me-2"></i>
                        Logout
                      </button>
                    </li>
                  </ul>
                </li>

                {/* Admin Badge (if admin) */}
                {user?.isAdmin && (
                  <li className="nav-item mx-2 d-none d-md-block">
                    <span className="badge" style={{
                      background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                      color: '#000',
                      padding: '0.5rem 1rem',
                      borderRadius: '20px',
                      fontSize: '0.8rem',
                      fontWeight: '600'
                    }}>
                      <i className="fas fa-star me-1"></i>
                      ADMIN
                    </span>
                  </li>
                )}
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;