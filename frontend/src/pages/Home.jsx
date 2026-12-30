import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-hero card">
      <h1>Canteen Management System</h1>
      <p>
        An online platform to manage menu items, categories, inventory, orders, billing and
        users for institutional canteens.
      </p>

      {!user && (
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/register">
            Get Started
          </Link>
          <Link className="btn btn-outline" to="/login">
            Login
          </Link>
        </div>
      )}

      {user && user.role === "customer" && (
        <Link className="btn btn-primary" to="/menu">
          Browse Menu
        </Link>
      )}

      {user && user.role === "admin" && (
        <Link className="btn btn-primary" to="/admin">
          Go to Dashboard
        </Link>
      )}
    </div>
  );
};

export default Home;
