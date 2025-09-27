import React, { useState } from "react";
import products from "./products";
import ProductCard from "./ProductCard";

function App() {
  const [cart, setCart] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);
  const [reviews, setReviews] = useState({});
  const [isCheckout, setIsCheckout] = useState(false);
  const [page, setPage] = useState("dashboard"); // "dashboard" | "cart" | "orders"

  const [checkoutData, setCheckoutData] = useState({
    name: "",
    address: "",
    payment: "transfer",
  });

  // Tambah ke keranjang
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Hapus dari keranjang
  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  // Checkout form handler
  const handleCheckoutChange = (e) => {
    const { name, value } = e.target;
    setCheckoutData({ ...checkoutData, [name]: value });
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();

    setOrderHistory([...orderHistory, ...cart]); // pindahkan produk ke pesanan
    alert(
      `✅ Pesanan berhasil!\n\nNama: ${checkoutData.name}\nAlamat: ${checkoutData.address}\nPembayaran: ${checkoutData.payment}\nTotal: Rp ${cart.reduce(
        (total, item) => total + item.price,
        0
      ).toLocaleString()}`
    );

    setCart([]);
    setIsCheckout(false);
    setPage("orders"); // pindah ke halaman Pesanan
  };

  // Review
  const handleReviewSubmit = (productId, rating, comment) => {
    setReviews({
      ...reviews,
      [productId]: { rating, comment },
    });
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <h1 style={styles.logo}> Giant Store</h1>
        <div style={styles.navLinks}>
          <button style={styles.link} onClick={() => setPage("dashboard")}>
            Produk
          </button>
          <button style={styles.link} onClick={() => setPage("cart")}>
            Keranjang ({cart.length})
          </button>
          <button style={styles.link} onClick={() => setPage("orders")}>
            Pesanan Saya
          </button>
        </div>
      </nav>

      {/* Page Rendering */}
      {page === "dashboard" && (
        <>
          <h2 style={styles.title}>Temukan Produk Favoritmu</h2>
          <div style={styles.grid}>
            {products.map((item) => (
              <ProductCard key={item.id} product={item} addToCart={addToCart} />
            ))}
          </div>
        </>
      )}

      {page === "cart" && (
        <div style={styles.pageBox}>
          <h2 style={styles.cartTitle}>Keranjang Belanja</h2>
          {isCheckout ? (
            <form style={styles.checkoutForm} onSubmit={handleCheckoutSubmit}>
              <label style={styles.label}>Nama Lengkap:</label>
              <input
                type="text"
                name="name"
                value={checkoutData.name}
                onChange={handleCheckoutChange}
                required
                style={styles.input}
              />

              <label style={styles.label}>Alamat:</label>
              <textarea
                name="address"
                value={checkoutData.address}
                onChange={handleCheckoutChange}
                required
                style={styles.textarea}
              />

              <label style={styles.label}>Metode Pembayaran:</label>
              <select
                name="payment"
                value={checkoutData.payment}
                onChange={handleCheckoutChange}
                style={styles.input}
              >
                <option value="transfer">Transfer Bank</option>
                <option value="cod">COD (Bayar di Tempat)</option>
                <option value="ewallet">E-Wallet</option>
              </select>

              <button type="submit" style={styles.checkoutButton}>
                ✅ Konfirmasi Pesanan
              </button>
            </form>
          ) : cart.length === 0 ? (
            <p style={styles.emptyCart}>Belum ada barang di keranjang</p>
          ) : (
            <>
              <ul style={styles.cartList}>
                {cart.map((item, index) => (
                  <li key={index} style={styles.cartItem}>
                    <span>
                      {item.name} - Rp {item.price.toLocaleString()}
                    </span>
                    <button
                      style={styles.removeButton}
                      onClick={() => removeFromCart(index)}
                    >
                      ❌
                    </button>
                  </li>
                ))}
              </ul>
              <p style={styles.total}>
                <strong>Total:</strong>{" "}
                <span style={styles.totalAmount}>
                  Rp{" "}
                  {cart
                    .reduce((total, item) => total + item.price, 0)
                    .toLocaleString()}
                </span>
              </p>
              <button
                style={styles.checkoutButton}
                onClick={() => setIsCheckout(true)}
              >
                🛒 Checkout
              </button>
            </>
          )}
        </div>
      )}

      {page === "orders" && (
        <div style={styles.pageBox}>
          <h2 style={styles.cartTitle}>Pesanan Saya</h2>
          {orderHistory.length === 0 ? (
            <p style={styles.emptyCart}>Belum ada pesanan</p>
          ) : (
            orderHistory.map((item, index) => (
              <div key={index} style={styles.orderItem}>
                <p>
                  {item.name} - Rp {item.price.toLocaleString()}
                </p>

                {reviews[item.id] ? (
                  <div style={styles.reviewBox}>
                    <p>⭐ {reviews[item.id].rating} / 5</p>
                    <p>{reviews[item.id].comment}</p>
                  </div>
                ) : (
                  <ReviewForm
                    product={item}
                    onSubmit={handleReviewSubmit}
                  />
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function ReviewForm({ product, onSubmit }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0 || comment.trim() === "") {
      alert("⚠️ Beri rating dan komentar dulu!");
      return;
    }
    onSubmit(product.id, rating, comment);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.reviewForm}>
      <div style={styles.stars}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            style={{
              fontSize: "1.5rem",
              cursor: "pointer",
              color: rating >= star ? "#facc15" : "#d1d5db",
            }}
            onClick={() => setRating(star)}
          >
            ★
          </span>
        ))}
      </div>
      <textarea
        style={styles.textarea}
        placeholder="Tulis komentar..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button type="submit" style={styles.checkoutButton}>
        Kirim Review
      </button>
    </form>
  );
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "'Poppins', sans-serif",
    background: "#f9fafb",
    minHeight: "100vh",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#111827",
    padding: "15px 30px",
    borderRadius: "12px",
    marginBottom: "30px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  },
  logo: { color: "white", fontSize: "1.8rem", fontWeight: "800" },
  navLinks: { display: "flex", gap: "20px" },
  link: {
    background: "transparent",
    border: "none",
    color: "white",
    cursor: "pointer",
    fontSize: "1rem",
  },
  title: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "2rem",
    fontWeight: "700",
    color: "#111827",
  },
  pageBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    maxWidth: "600px",
    margin: "0 auto",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  cartTitle: {
    marginBottom: "15px",
    fontSize: "1.3rem",
    fontWeight: "600",
    color: "#1f2937",
  },
  emptyCart: { color: "#6b7280", fontStyle: "italic" },
  cartList: { listStyle: "none", padding: 0 },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
    borderBottom: "1px solid #e5e7eb",
  },
  removeButton: {
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    padding: "4px 8px",
  },
  total: { marginTop: "15px" },
  totalAmount: { color: "#059669", fontWeight: "700" },
  checkoutButton: {
    marginTop: "15px",
    background: "#111827",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    padding: "10px 15px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  checkoutForm: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  label: { fontWeight: "600" },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
  },
  textarea: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    resize: "none",
  },
  orderItem: { borderBottom: "1px solid #e5e7eb", padding: "10px 0" },
  reviewForm: {
    marginTop: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  stars: { display: "flex", gap: "5px" },
  reviewBox: {
    marginTop: "10px",
    padding: "10px",
    background: "#f3f4f6",
    borderRadius: "8px",
  },
};

export default App;
