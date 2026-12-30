import { useEffect, useState } from "react";
import api from "../../api/axios";

const Billing = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBills = async () => {
    setLoading(true);
    const { data } = await api.get("/bills");
    setBills(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const handleMarkPaid = async (id) => {
    await api.put(`/bills/${id}/pay`);
    fetchBills();
  };

  if (loading) return <p>Loading bills...</p>;

  return (
    <div>
      <h2>Billing &amp; Payments</h2>

      <table className="table">
        <thead>
          <tr>
            <th>Bill No.</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((bill) => (
            <tr key={bill._id}>
              <td>{bill.billNumber}</td>
              <td>{bill.customer?.name}</td>
              <td>Rs. {bill.amount}</td>
              <td>{bill.paymentMethod}</td>
              <td className={bill.paymentStatus === "Paid" ? "stock-ok" : "stock-out"}>
                {bill.paymentStatus}
              </td>
              <td>{new Date(bill.createdAt).toLocaleDateString()}</td>
              <td>
                {bill.paymentStatus === "Unpaid" && (
                  <button className="btn btn-primary" onClick={() => handleMarkPaid(bill._id)}>
                    Mark Paid
                  </button>
                )}
              </td>
            </tr>
          ))}
          {bills.length === 0 && (
            <tr>
              <td colSpan={7}>No bills generated yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Billing;
