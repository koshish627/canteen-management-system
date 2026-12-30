import { useEffect, useState } from "react";
import api from "../../api/axios";

const statusColors = {
  Pending: "badge-pending",
  Preparing: "badge-preparing",
  Ready: "badge-ready",
  Completed: "badge-completed",
  Cancelled: "badge-cancelled",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    const { data } = await api.get("/orders");
    setOrders(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this order?")) return;
    await api.put(`/orders/${id}/cancel`);
    fetchOrders();
  };

  if (loading) return <p>Loading orders...</p>;

  return (
    <div>
      <h2>My Orders</h2>
      {orders.length === 0 && <p>You haven't placed any orders yet.</p>}

      {orders.map((order) => (
        <div className="card order-card" key={order._id}>
          <div className="order-header">
            <span>Order #{order._id.slice(-6).toUpperCase()}</span>
            <span className={`badge ${statusColors[order.status]}`}>{order.status}</span>
          </div>
          <ul>
            {order.items.map((i, idx) => (
              <li key={idx}>
                {i.name} x {i.quantity} = Rs. {i.price * i.quantity}
              </li>
            ))}
          </ul>
          <p>
            <strong>Total: Rs. {order.totalAmount}</strong> | Payment: {order.paymentStatus} (
            {order.paymentMethod})
          </p>
          <p className="muted">Placed on {new Date(order.createdAt).toLocaleString()}</p>
          {order.status === "Pending" && (
            <button className="btn btn-outline" onClick={() => handleCancel(order._id)}>
              Cancel Order
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default Orders;
