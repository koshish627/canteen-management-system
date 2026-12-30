import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";

import Menu from "./pages/customer/Menu.jsx";
import Cart from "./pages/customer/Cart.jsx";
import Orders from "./pages/customer/Orders.jsx";

import Dashboard from "./pages/admin/Dashboard.jsx";
import CategoryManagement from "./pages/admin/CategoryManagement.jsx";
import MenuManagement from "./pages/admin/MenuManagement.jsx";
import InventoryManagement from "./pages/admin/InventoryManagement.jsx";
import OrderManagement from "./pages/admin/OrderManagement.jsx";
import Billing from "./pages/admin/Billing.jsx";
import UserManagement from "./pages/admin/UserManagement.jsx";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Customer routes */}
          <Route
            path="/menu"
            element={
              <ProtectedRoute role="customer">
                <Menu />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute role="customer">
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute role="customer">
                <Orders />
              </ProtectedRoute>
            }
          />

          {/* Admin routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/categories"
            element={
              <ProtectedRoute role="admin">
                <CategoryManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/menu"
            element={
              <ProtectedRoute role="admin">
                <MenuManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/inventory"
            element={
              <ProtectedRoute role="admin">
                <InventoryManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <ProtectedRoute role="admin">
                <OrderManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/billing"
            element={
              <ProtectedRoute role="admin">
                <Billing />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute role="admin">
                <UserManagement />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;




// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar.jsx";
// import ProtectedRoute from "./components/ProtectedRoute.jsx";

// import Home from "./pages/Home.jsx";
// import Login from "./pages/auth/Login.jsx";
// import Register from "./pages/auth/Register.jsx";

// import Menu from "./pages/customer/Menu.jsx";
// import Cart from "./pages/customer/Cart.jsx";
// import Orders from "./pages/customer/Orders.jsx";

// import Dashboard from "./pages/admin/Dashboard.jsx";
// import CategoryManagement from "./pages/admin/CategoryManagement.jsx";
// import MenuManagement from "./pages/admin/MenuManagement.jsx";
// import InventoryManagement from "./pages/admin/InventoryManagement.jsx";
// import OrderManagement from "./pages/admin/OrderManagement.jsx";
// import Billing from "./pages/admin/Billing.jsx";
// import UserManagement from "./pages/admin/UserManagement.jsx";

// // Settings component import गर्ने
// import Settings from "./components/Settings.jsx";

// function App() {
//   return (
//     <div className="app-shell">
//       <Navbar />
//       <main className="container">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* Settings Route - Customer र Admin दुवैको लागि */}
//           <Route
//             path="/settings"
//             element={
//               <ProtectedRoute>
//                 <Settings />
//               </ProtectedRoute>
//             }
//           />

//           {/* Customer routes */}
//           <Route
//             path="/menu"
//             element={
//               <ProtectedRoute role="customer">
//                 <Menu />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/cart"
//             element={
//               <ProtectedRoute role="customer">
//                 <Cart />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/orders"
//             element={
//               <ProtectedRoute role="customer">
//                 <Orders />
//               </ProtectedRoute>
//             }
//           />

//           {/* Admin routes */}
//           <Route
//             path="/admin"
//             element={
//               <ProtectedRoute role="admin">
//                 <Dashboard />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/categories"
//             element={
//               <ProtectedRoute role="admin">
//                 <CategoryManagement />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/menu"
//             element={
//               <ProtectedRoute role="admin">
//                 <MenuManagement />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/inventory"
//             element={
//               <ProtectedRoute role="admin">
//                 <InventoryManagement />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/orders"
//             element={
//               <ProtectedRoute role="admin">
//                 <OrderManagement />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/billing"
//             element={
//               <ProtectedRoute role="admin">
//                 <Billing />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <ProtectedRoute role="admin">
//                 <UserManagement />
//               </ProtectedRoute>
//             }
//           />

//           <Route path="*" element={<Home />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }

// export default App;