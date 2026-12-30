// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext.jsx";
// import { useCart } from "../context/CartContext.jsx";

// const Navbar = () => {
//   const { user, logout } = useAuth();
//   const { totalItems } = useCart();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <nav className="navbar">
//       <Link to="/" className="brand">
//         🍽️ Canteen Management System
//       </Link>

//       <div className="nav-links">
//         {!user && (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register">Register</Link>
//           </>
//         )}

//         {user && user.role === "customer" && (
//           <>
//             <Link to="/menu">🍴Menu</Link>
//             <Link to="/cart">🛒Cart ({totalItems})</Link>
//             <Link to="/orders">My Orders</Link>
//           </>
//         )}

//         {user && user.role === "admin" && (
//           <>
//             <Link to="/admin">Dashboard</Link>
//             <Link to="/admin/categories">Categories</Link>
//             <Link to="/admin/menu">Menu</Link>
//             <Link to="/admin/inventory">Inventory</Link>
//             <Link to="/admin/orders">Orders</Link>
//             <Link to="/admin/billing">Billing</Link>
//             <Link to="/admin/users">Users</Link>
//           </>
//         )}

//         {user && (
//           <>
//             <span className="user-badge">{user.name} ({user.role})</span>
//             <button onClick={handleLogout} className="btn btn-outline">
//               Logout
//             </button>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        🍽️ Canteen Management System
      </Link>

      <div className="nav-links">
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {user && user.role === "customer" && (
          <>
            <Link to="/menu">🍴Menu</Link>
            <Link to="/cart">🛒Cart ({totalItems})</Link>
            <Link to="/orders">My Orders</Link>
          </>
        )}

        {user && user.role === "admin" && (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/admin/categories">Categories</Link>
            <Link to="/admin/menu">Menu</Link>
            <Link to="/admin/inventory">Inventory</Link>
            <Link to="/admin/orders">Orders</Link>
            <Link to="/admin/billing">Billing</Link>
            <Link to="/admin/users">Users</Link>
          </>
        )}

        {/* Setting option sob logged-in user-er jonno */}
        {user && (
          <>
            <Link to="/settings">⚙️ Settings</Link>
            <span className="user-badge">{user.name} ({user.role})</span>
            <button onClick={handleLogout} className="btn btn-outline">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;