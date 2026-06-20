import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div
      style={{
        border: "1px solid #444",
        borderRadius: "10px",
        padding: "15px",
        textAlign: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
        background: "#1e1e1e",
        color: "white",
      }}
    >
      <Link
        to={`/product/${product._id}`}
        style={{
          textDecoration: "none",
          color: "white",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "200px",
            height: "200px",
            objectFit: "cover",
          }}
        />

        <h2>{product.name}</h2>

        <h3>₹{product.price}</h3>

        <p style={{ color: "#ccc" }}>
          {product.description}
        </p>

        <p
          style={{
            color:
              product.countInStock > 0
                ? "#90EE90"
                : "#ff6b6b",
            fontWeight: "bold",
          }}
        >
          Stock: {product.countInStock}
        </p>
      </Link>

      <button
        disabled={product.countInStock === 0}
        onClick={() => addToCart(product)}
        style={{
          padding: "10px 20px",
          cursor:
            product.countInStock === 0
              ? "not-allowed"
              : "pointer",
          background:
            product.countInStock === 0
              ? "#666"
              : "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          marginTop: "10px",
        }}
      >
        {product.countInStock === 0
          ? "Out Of Stock"
          : "Add To Cart"}
      </button>
    </div>
  );
}

export default ProductCard;