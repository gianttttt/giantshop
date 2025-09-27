// src/Navbar.js
import React from "react";

function Navbar({ cartCount }) {
  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}> Giant Store</div>
      <ul style={styles.navLinks}>
        <li><a href="#" style={styles.link}>Home</a></li>
        <li><a href="#" style={styles.link}>Produk</a></li>
        <li><a href="#" style={styles.link}>Tentang</a></li>
      </ul>
      <div style={styles.cart}>
        🛒
         <span style={styles.cartCount}>{cartCount}</span>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#111827",
    color: "white",
    padding: "15px 30px",
    borderRadius: "8px",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    fontFamily: "'Poppins', sans-serif",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "700",
  },
  navLinks: {
    display: "flex",
    listStyle: "none",
    gap: "20px",
    margin: 0,
    padding: 0,
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
    transition: "color 0.3s",
  },
  cart: {
    fontSize: "1.2rem",
    position: "relative",
  },
  cartCount: {
    background: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 8px",
    fontSize: "0.8rem",
    position: "absolute",
    top: "-8px",
    right: "-12px",
  },
};

export default Navbar;
