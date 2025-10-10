import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../features/userSlice";
import { clearCart } from "../features/cartSlice";

const Header = () => {
  const user = useSelector((state) => state.user);
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logoutUser());
    
    dispatch(clearCart());
  };

  return (
    <header className="header">
      <div className="container">
        <h2>MobileWorld</h2>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/profile">Profile</Link>
      
        </nav>

        {user && (
          <div className="user-info">
            <span>Hi, {user.name}</span>
            <br />
             <span>Cart Count:{cart.length}</span>
            <br />
            <button onClick={handleLogout}>Logout</button>
            <br />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
