import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../features/userSlice";
import { clearCart } from "../features/cartSlice";

const Header = () => {
  const user = useSelector((state) => state.user);
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);

  const handleLogout = () => {
    dispatch(logoutUser());
    dispatch(clearCart());
    setProfileDropdown(false);
  };

  const getAvatarColor = (name) => {
    const colors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"];
    return colors[name?.charCodeAt(0) % colors.length || 0];
  };

  return (
    <div style={styles.header}>
      <div style={styles.container}>
        <h2 style={styles.logo}>MobileWorld</h2>
        
        <nav style={styles.navbar}>
          <ul style={styles.navList}>
            <li><Link to="/" style={styles.navLink}>Home</Link></li>
            <li><Link to="/blog" style={styles.navLink}>Blog</Link></li>
            
            <li style={styles.dropdownItem}
                onMouseEnter={() => setServicesDropdown(true)}
                onMouseLeave={() => setServicesDropdown(false)}>
              <button style={styles.dropdownToggle}>
                Services <span style={styles.arrow}>▼</span>
              </button>
              {servicesDropdown && (
                <div style={styles.dropdownMenu}>
                  <Link to="/services" style={styles.dropdownLink}>All Services</Link>
                  <Link to="/services#mobilerepair" style={styles.dropdownLink}>Mobile Repair</Link>
                  <Link to="/services#accessories" style={styles.dropdownLink}>Accessories</Link>
                  <Link to="/services#insurance" style={styles.dropdownLink}>Insurance</Link>
                </div>
              )}
            </li>

            <li><Link to="/gallery" style={styles.navLink}>Gallery</Link></li>
            <li><Link to="/shop" style={styles.navLink}>Shop</Link></li>
            
            {user && (
              <li style={styles.dropdownItem}
                  onMouseEnter={() => setProfileDropdown(true)}
                  onMouseLeave={() => setProfileDropdown(false)}>
                <button style={styles.profileToggle}>
                  <div style={{...styles.avatar, backgroundColor: getAvatarColor(user.name)}}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                </button>
                {profileDropdown && (
                  <div style={styles.profileDropdownMenu}>
                    <div style={styles.profileInfo}>
                      <div style={{...styles.avatarLarge, backgroundColor: getAvatarColor(user.name)}}>
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <strong style={styles.userName}>{user.name}</strong>
                        <div style={styles.userEmail}>{user.email}</div>
                      </div>
                    </div>
                    <Link to="/profile" style={styles.dropdownLink}>My Profile</Link>
                    <Link to="/shop" style={styles.dropdownLink}>Shop</Link>
                    <div style={styles.cartInfo}>Cart Items: {cart.length}</div>
                    <button style={styles.logoutButton} onClick={handleLogout}>Logout</button>
                  </div>
                )}
              </li>
            )}
          </ul>
        </nav>
        
        {!user && (
          <div style={styles.authLinks}>
            <Link to="/register" style={styles.authLink}>Register</Link>
            <Link to="/login" style={styles.authLink}>Login</Link>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  header: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#6f05faff",
    color: "white",
    padding: "1rem 0",
    boxShadow: "0 2px 10px rgba(60, 13, 231, 0.1)",
    zIndex: 1000,
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  logo: {
    margin: 0,
    color: "#ecf0f1",
    fontSize: "1.5rem",
  },
  navbar: {
    flex: 1,
    margin: "0 2rem",
  },
  navList: {
    display: "flex",
    listStyle: "none",
    margin: 0,
    padding: 10,
    alignItems: "center",
    gap: "1.5rem",
  },
  navLink: {
    color: "#ecf0f1",
    textDecoration: "none",
    padding: "0.5rem",
  },
  dropdownItem: {
    position: "relative",
  },
  dropdownToggle: {
    background: "none",
    border: "none",
    color: "#ecf0f1",
    cursor: "pointer",
    padding: "0.5rem",
    display: "flex",
    alignItems: "center",
    gap: "0.3rem",
  },
  profileToggle: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
  },
  arrow: {
    fontSize: "0.6rem",
  },
  dropdownMenu: {
    position: "absolute",
    top: "100%",
    left: 0,
    backgroundColor: "white",
    minWidth: "160px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    borderRadius: "4px",
    padding: "0.5rem 0",
  },
  profileDropdownMenu: {
    position: "absolute",
    top: "100%",
    right: 0,
    backgroundColor: "white",
    minWidth: "220px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    borderRadius: "8px",
    padding: "1rem",
    color: "#333",
  },
  dropdownLink: {
    display: "block",
    padding: "0.5rem 1rem",
    color: "#333",
    textDecoration: "none",
  },
  avatar: {
    width: "35px",
    height: "35px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1rem",
    fontWeight: "bold",
    color: "white",
    border: "2px solid #ecf0f1",
  },
  avatarLarge: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "white",
    marginRight: "0.8rem",
  },
  profileInfo: {
    display: "flex",
    alignItems: "center",
    marginBottom: "1rem",
    paddingBottom: "1rem",
    borderBottom: "1px solid #eee",
  },
  userName: {
    fontSize: "1rem",
  },
  userEmail: {
    fontSize: "0.8rem",
    color: "#666",
  },
  cartInfo: {
    padding: "0.5rem",
    backgroundColor: "#f8f9fa",
    borderRadius: "4px",
    margin: "0.5rem 0",
    textAlign: "center",
    fontSize: "0.8rem",
  },
  logoutButton: {
    width: "100%",
    padding: "0.5rem",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "0.5rem",
  },
  authLinks: {
    display: "flex",
    gap: "1rem",
  },
  authLink: {
    color: "#ecf0f1",
    textDecoration: "none",
    padding: "0.5rem 1rem",
    border: "1px solid #ecf0f1",
    borderRadius: "4px",
  },
};

export default Header;