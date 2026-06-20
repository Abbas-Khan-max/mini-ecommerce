import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { cartItems } = useContext(CartContext);

  const token = localStorage.getItem("token");

  const logoutHandler = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px",
        background: "#222",
        color: "white",
      }}
    >
      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
        }}
      >
        <h2>Mini E-Commerce Store</h2>
      </Link>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <Link
          to="/cart"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          <h3>Cart ({cartItems.length})</h3>
        </Link>

        {token && (
          <Link
            to="/orders"
            style={{
              color: "white",
              textDecoration: "none",
            }}
          >
            Orders
          </Link>
        )}

        {token ? (
          <>
            <span>Logged In</span>

            <button
              onClick={logoutHandler}
              style={{
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              style={{
                color: "white",
                textDecoration: "none",
              }}
            >
              Login
            </Link>

            <Link
              to="/register"
              style={{
                color: "white",
                textDecoration: "none",
              }}
            >
              Register
            </Link>

            <span>Guest</span>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;