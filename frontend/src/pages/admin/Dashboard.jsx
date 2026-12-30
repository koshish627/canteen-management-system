import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const Dashboard = () => {
  const [stats, setStats] = useState({
    menuItems: 0,
    categories: 0,
    orders: 0,
    pendingOrders: 0,
    lowStock: 0,
    users: 0,
  });

  useEffect(() => {
    const load = async () => {
      const [menu, categories, orders, inventory, users] = await Promise.all([
        api.get("/menu"),
        api.get("/categories"),
        api.get("/orders"),
        api.get("/inventory"),
        api.get("/users"),
      ]);

      setStats({
        menuItems: menu.data.length,
        categories: categories.data.length,
        orders: orders.data.length,
        pendingOrders: orders.data.filter((o) => o.status === "Pending").length,
        lowStock: inventory.data.filter((i) => i.quantity <= i.reorderLevel).length,
        users: users.data.length,
      });
    };
    load();
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="grid stats-grid">
        <Link to="/admin/menu" className="card stat-card">
          <h3>{stats.menuItems}</h3>
          <p>Menu Items</p>
        </Link>
        <Link to="/admin/categories" className="card stat-card">
          <h3>{stats.categories}</h3>
          <p>Categories</p>
        </Link>
        <Link to="/admin/orders" className="card stat-card">
          <h3>{stats.orders}</h3>
          <p>Total Orders</p>
        </Link>
        <Link to="/admin/orders" className="card stat-card highlight">
          <h3>{stats.pendingOrders}</h3>
          <p>Pending Orders</p>
        </Link>
        <Link to="/admin/inventory" className="card stat-card warning">
          <h3>{stats.lowStock}</h3>
          <p>Low Stock Items</p>
        </Link>
        <Link to="/admin/users" className="card stat-card">
          <h3>{stats.users}</h3>
          <p>Registered Users</p>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
