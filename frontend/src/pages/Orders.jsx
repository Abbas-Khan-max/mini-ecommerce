import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/orders",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Orders</h1>

      {orders.map((order) => (
        <div
          key={order._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
          }}
        >
          <h3>
            Order ID: {order._id}
          </h3>

          <p>
            <strong>Status:</strong>{" "}
            {order.status}
          </p>

          <p>
            <strong>Total:</strong> ₹
            {order.totalAmount}
          </p>

          <p>
            <strong>Placed On:</strong>{" "}
            {new Date(
              order.createdAt
            ).toLocaleString()}
          </p>

          <hr />

          {order.products.map(
            (product, index) => (
              <div key={index}>
                <p>
                  {product.name} ×{" "}
                  {product.qty}
                </p>
              </div>
            )
          )}
        </div>
      ))}
    </div>
  );
}

export default Orders;