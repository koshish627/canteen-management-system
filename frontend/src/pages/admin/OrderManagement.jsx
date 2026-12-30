import { useEffect, useState } from "react";
import api from "../../api/axios";

const STATUS_FLOW = ["Pending", "Preparing", "Ready", "Completed", "Cancelled"];

const statusColors = {
  Pending: "badge-pending",
  Preparing: "badge-preparing",
  Ready: "badge-ready",
  Completed: "badge-completed",
  Cancelled: "badge-cancelled",
};

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    const params = statusFilter ? { status: statusFilter } : {};
    const { data } = await api.get("/orders", { params });
    setOrders(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleStatusChange = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    fetchOrders();
  };

  return (
    <div>
      <h2>Order Management</h2>

      <div className="filters">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          {STATUS_FLOW.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading orders...</p>
      ) : (
        orders.map((order) => (
          <div className="card order-card" key={order._id}>
            <div className="order-header">
              <span>
                Order #{order._id.slice(-6).toUpperCase()} — {order.customer?.name} (
                {order.customer?.email})
              </span>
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

            <label>Update Status:</label>
            <select
              value={order.status}
              onChange={(e) => handleStatusChange(order._id, e.target.value)}
            >
              {STATUS_FLOW.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        ))
      )}
      {!loading && orders.length === 0 && <p>No orders found.</p>}
    </div>
  );
};

export default OrderManagement;
