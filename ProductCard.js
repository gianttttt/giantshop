import React, { useState } from "react";

function ProductCard({ product, addToCart }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [savedComment, setSavedComment] = useState("");

  const handleCommentSubmit = () => {
    setSavedComment(comment);
    setComment("");
  };

  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.name} style={styles.image} />
      <h3 style={styles.name}>{product.name}</h3>
      <p style={styles.price}>Rp {product.price.toLocaleString()}</p>

      {/* Rating */}
      <div style={styles.rating}>
        {[...Array(5)].map((star, index) => {
          const starValue = index + 1;
          return (
            <span
              key={index}
              style={{
                cursor: "pointer",
                fontSize: "1.5rem",
                color: starValue <= (hover || rating) ? "#fbbf24" : "#d1d5db",
                transition: "color 0.2s ease",
              }}
              onClick={() => setRating(starValue)}
              onMouseEnter={() => setHover(starValue)}
              onMouseLeave={() => setHover(rating)}
            >
              ★
            </span>
          );
        })}
      </div>

      {/* Komentar */}
      <div style={styles.commentBox}>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Tulis komentar..."
          style={styles.textarea}
        />
        <button onClick={handleCommentSubmit} style={styles.commentButton}>
          Simpan
        </button>
      </div>

      {savedComment && (
        <p style={styles.savedComment}>
          💬 {savedComment}
        </p>
      )}

      <button style={styles.button} onClick={() => addToCart(product)}>
        Beli
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "16px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "transform 0.2s ease",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "12px",
    marginBottom: "15px",
  },
  name: {
    fontSize: "1.2rem",
    fontWeight: "600",
    margin: "10px 0",
    color: "#111827",
  },
  price: {
    fontSize: "1rem",
    fontWeight: "500",
    color: "#059669",
    marginBottom: "15px",
  },
  rating: {
    marginBottom: "10px",
  },
  commentBox: {
    marginBottom: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  textarea: {
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    resize: "none",
    fontFamily: "inherit",
    fontSize: "0.9rem",
  },
  commentButton: {
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    padding: "6px 10px",
    fontSize: "0.9rem",
    fontWeight: "500",
    transition: "background 0.2s ease",
  },
  savedComment: {
    marginTop: "10px",
    fontStyle: "italic",
    color: "#374151",
  },
  button: {
    marginTop: "15px",
    background: "#111827",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    padding: "10px 15px",
    fontSize: "1rem",
    fontWeight: "600",
    transition: "background 0.2s ease",
  },
};

export default ProductCard;
