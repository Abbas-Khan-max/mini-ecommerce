import { useContext } from "react";
import axios from "axios";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cartItems, clearCart } =
    useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const placeOrder = async () => {
    try {
      const token =
        localStorage.getItem("token");

  const orderData = {
  userId: "123",
  products: cartItems,
  totalAmount: totalPrice,
};

      await axios.post(
        "http://localhost:5000/api/orders",
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order Placed Successfully!");

      clearCart();
    } catch (error) {
  console.log("FULL ERROR:", error);
  console.log("RESPONSE:", error.response);

  alert(
    error.response?.data?.message ||
    error.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout</h1>

      {cartItems.map((item) => (
        <div
          key={item._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "10px",
          }}
        >
          <h3>{item.name}</h3>

          <p>Quantity: {item.qty}</p>

          <p>
            Price: ₹{item.price * item.qty}
          </p>
        </div>
      ))}

      <hr />

      <h2>Total: ₹{totalPrice}</h2>

      <button
        onClick={placeOrder}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;