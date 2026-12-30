// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../api/axios";
// import { useCart } from "../../context/CartContext.jsx";

// const Cart = () => {
//   const { items, updateQuantity, removeItem, clearCart, totalAmount } = useCart();
//   const [paymentMethod, setPaymentMethod] = useState("Cash");
//   const [error, setError] = useState("");
//   const [placing, setPlacing] = useState(false);
//   const navigate = useNavigate();

//   const handlePlaceOrder = async () => {
//     setError("");
//     setPlacing(true);
//     try {
//       const payload = {
//         items: items.map((i) => ({ menuItem: i.menuItem, quantity: i.quantity })),
//         paymentMethod,
//       };
//       await api.post("/orders", payload);
//       clearCart();
//       navigate("/orders");
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to place order");
//     } finally {
//       setPlacing(false);
//     }
//   };

//   if (items.length === 0) {
//     return (
//       <div>
//         <h2>Your Cart</h2>
//         <p>Your cart is empty. Browse the menu to add items.</p>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h2>Your Cart</h2>
//       {error && <p className="error-text">{error}</p>}

//       <table className="table">
//         <thead>
//           <tr>
//             <th>Item</th>
//             <th>Price</th>
//             <th>Quantity</th>
//             <th>Subtotal</th>
//             <th></th>
//           </tr>
//         </thead>
//         <tbody>
//           {items.map((i) => (
//             <tr key={i.menuItem}>
//               <td>{i.name}</td>
//               <td>Rs. {i.price}</td>
//               <td>
//                 <input
//                   type="number"
//                   min={1}
//                   max={i.stockQuantity}
//                   value={i.quantity}
//                   onChange={(e) => updateQuantity(i.menuItem, Number(e.target.value))}
//                   style={{ width: "60px" }}
//                 />
//               </td>
//               <td>Rs. {i.price * i.quantity}</td>
//               <td>
//                 <button className="btn btn-outline" onClick={() => removeItem(i.menuItem)}>
//                   Remove
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <h3>Total: Rs. {totalAmount}</h3>

//       <label>Payment Method</label>
//       <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
//         <option value="Cash">Cash</option>
//         <option value="Online">Online</option>
//       </select>

//       <div style={{ marginTop: "1rem" }}>
//         <button className="btn btn-primary" onClick={handlePlaceOrder} disabled={placing}>
//           {placing ? "Placing order..." : "Place Order"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Cart;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useCart } from "../../context/CartContext.jsx";

const Cart = () => {
  const { items, updateQuantity, removeItem, clearCart, totalAmount } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  // 1. यहाँ आफ्नो Direct Online .jpg Image Link राख्नुहोस्
  const qrImageUrl = "https://via.placeholder.com/200?text=Scan+QR+to+Pay";

  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    setError("");
    setPlacing(true);
    try {
      const payload = {
        items: items.map((i) => ({ menuItem: i.menuItem, quantity: i.quantity })),
        paymentMethod,
      };
      
      const res = await api.post("/orders", payload);
      
      setCompletedOrder({
        orderId: res.data._id || Date.now(),
        items: [...items],
        totalAmount,
        paymentMethod,
        date: new Date().toLocaleString(),
      });

      clearCart();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order");
    } finally {
      setPlacing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Order Success भएपछि Receipt/Bill देखाइने Screen
  if (completedOrder) {
    return (
      <div style={{ maxWidth: "500px", margin: "2rem auto", padding: "1.5rem", border: "1px solid #ddd", borderRadius: "8px" }}>
        <div id="printable-bill">
          <h2 style={{ textAlign: "center" }}>Canteen Receipt</h2>
          <hr />
          <p><strong>Order ID:</strong> #{completedOrder.orderId}</p>
          <p><strong>Date:</strong> {completedOrder.date}</p>
          <p><strong>Payment Method:</strong> {completedOrder.paymentMethod}</p>
          
          <table className="table" style={{ width: "100%", marginTop: "1rem" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Item</th>
                <th>Qty</th>
                <th style={{ textAlign: "right" }}>Price</th>
                <th style={{ textAlign: "right" }}>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {completedOrder.items.map((i) => (
                <tr key={i.menuItem}>
                  <td>{i.name}</td>
                  <td style={{ textAlign: "center" }}>{i.quantity}</td>
                  <td style={{ textAlign: "right" }}>Rs. {i.price}</td>
                  <td style={{ textAlign: "right" }}>Rs. {i.price * i.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ textAlign: "right", marginTop: "1rem" }}>
            Total: Rs. {completedOrder.totalAmount}
          </h3>
        </div>

        <div className="no-print" style={{ display: "flex", gap: "10px", marginTop: "1.5rem" }}>
          <button className="btn btn-primary" onClick={handlePrint}>
            🖨️ Print / Save as PDF
          </button>
          <button className="btn btn-outline" onClick={() => navigate("/orders")}>
            View All Orders
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div>
        <h2>Your Cart</h2>
        <p>Your cart is empty. Browse the menu to add items.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Your Cart</h2>
      {error && <p className="error-text">{error}</p>}

      <table className="table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.menuItem}>
              <td>{i.name}</td>
              <td>Rs. {i.price}</td>
              <td>
                <input
                  type="number"
                  min={1}
                  max={i.stockQuantity}
                  value={i.quantity}
                  onChange={(e) => updateQuantity(i.menuItem, Number(e.target.value))}
                  style={{ width: "60px" }}
                />
              </td>
              <td>Rs. {i.price * i.quantity}</td>
              <td>
                <button className="btn btn-outline" onClick={() => removeItem(i.menuItem)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total: Rs. {totalAmount}</h3>

      <label style={{ display: "block", marginBottom: "0.5rem" }}>Payment Method</label>
      <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
        <option value="Cash">Cash</option>
        <option value="Online">Online</option>
      </select>

      {/* Online Select गर्दा Online JPG Image देखाउने */}
      {paymentMethod === "Online" && (
        <div style={{ marginTop: "1rem", textAlign: "center", padding: "1rem", border: "1px solid #ccc", borderRadius: "8px", maxWidth: "300px" }}>
          <h4>Scan to Pay</h4>
          <img 
            src={qrImageUrl} 
            alt="Payment QR Code" 
            style={{ width: "200px", height: "200px", objectFit: "contain", margin: "10px 0" }} 
            onError={(e) => {
              e.target.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJJdURqprId4P1sc7bNBFMxOREUGXDXx0KFmwrPRymMw&s=10";
            }}
          />
          <p style={{ fontSize: "0.9rem", color: "#555" }}>
            Scan using eSewa / Khalti to pay  and print bill <strong>Rs. {totalAmount}</strong>
          </p>
        </div>
      )}

      <div style={{ marginTop: "1rem" }}>
        <button className="btn btn-primary" onClick={handlePlaceOrder} disabled={placing}>
          {placing ? "Placing order..." : "Place Order"}
        </button>
      </div>
    </div>
  );
};

export default Cart;