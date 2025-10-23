
import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const Profile = () => {
  const user = useSelector((state) => state.user);


  const getAvatarColor = (name) => {
    const colors = [
      "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7",
      "#DDA0DD", "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E9",
      "#F8C471", "#82E0AA", "#F1948A", "#85C1E9", "#D7BDE2"
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  if (!user) return <Navigate to="/register" replace />;

  return (
    <div style={styles.profilePage}>
      <h1 style={styles.title}>User Profile</h1>
      <div style={styles.profileCard}>
        <div 
          style={{
            ...styles.avatar,
            backgroundColor: getAvatarColor(user.name),
          }}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>
        <h2 style={styles.userName}>{user.name}</h2>
        <p style={styles.info}><strong>Email:</strong> {user.email}</p>
        <p style={styles.info}><strong>Mobile:</strong> {user.mobile}</p>
      </div>
    </div>
  );
};


const styles = {
  profilePage: {
    maxWidth: "600px",
    margin: "0 auto",
    padding: "20px",
  },
  title: {
    textAlign: "center",
    color: "#333",
    marginBottom: "30px",
    fontSize: "2rem",
    fontWeight: "600",
  },
  profileCard: {
    background: "white",
    borderRadius: "12px",
    padding: "30px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
  },
  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px",
    fontSize: "32px",
    fontWeight: "bold",
    color: "white",
    border: "3px solid white",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
  },
  userName: {
    margin: "0 0 15px 0",
    color: "#333",
    fontSize: "24px",
    fontWeight: "600",
  },
  info: {
    margin: "10px 0",
    fontSize: "16px",
    color: "#666",
    lineHeight: "1.5",
  },
};

export default Profile;