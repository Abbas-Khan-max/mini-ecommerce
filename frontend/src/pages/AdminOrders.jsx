import { useEffect, useState } from "react";
import axios from "axios";

function AdminOrders() {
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

  const updateStatus = async (
    id,
    status
  ) => {
    try {
      const token =
        localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/orders/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Orders</h1>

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
            Status:
            <strong>
              {" "}
              {order.status}
            </strong>
          </p>

          <p>
            Total: ₹
            {order.totalAmount}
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

          <div
            style={{
              marginTop: "15px",
            }}
          >
            <button
              onClick={() =>
                updateStatus(
                  order._id,
                  "Processing"
                )
              }
            >
              Processing
            </button>

            <button
              onClick={() =>
                updateStatus(
                  order._id,
                  "Shipped"
                )
              }
              style={{
                marginLeft: "10px",
              }}
            >
              Shipped
            </button>

            <button
              onClick={() =>
                updateStatus(
                  order._id,
                  "Delivered"
                )
              }
              style={{
                marginLeft: "10px",
              }}
            >
              Delivered
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;