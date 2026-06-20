import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h2>Your cart is empty</h2>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item._id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "10px",
              }}
            >
              <h3>{item.name}</h3>

              <p>₹{item.price}</p>

              <h4>Quantity: {item.qty}</h4>

              <button
                onClick={() => decreaseQty(item._id)}
              >
                -
              </button>

              <button
                onClick={() => increaseQty(item._id)}
                style={{ marginLeft: "10px" }}
              >
                +
              </button>

              <br />
              <br />

              <button
                onClick={() => removeFromCart(item._id)}
              >
                Remove
              </button>
            </div>
          ))}

          <Link to="/checkout">
            <button
              style={{
                padding: "10px 20px",
                marginTop: "10px",
                cursor: "pointer",
              }}
            >
              Proceed To Checkout
            </button>
          </Link>

          <hr />

          <h2>Total: ₹{totalPrice}</h2>
        </>
      )}
    </div>
  );
};

export default Cart;