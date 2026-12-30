import { useEffect, useState } from "react";
import api from "../../api/axios";

const emptyForm = { itemName: "", unit: "", quantity: "", reorderLevel: "" };

const InventoryManagement = () => {
  const [inventory, setInventory] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const fetchInventory = async () => {
    const { data } = await api.get("/inventory");
    setInventory(data);
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const payload = {
        itemName: form.itemName,
        unit: form.unit,
        quantity: Number(form.quantity),
        reorderLevel: Number(form.reorderLevel || 5),
      };
      if (editingId) {
        await api.put(`/inventory/${editingId}`, payload);
      } else {
        await api.post("/inventory", payload);
      }
      resetForm();
      fetchInventory();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save inventory item");
    }
  };

  const handleEdit = (item) => {
    setForm({
      itemName: item.itemName,
      unit: item.unit,
      quantity: item.quantity,
      reorderLevel: item.reorderLevel,
    });
    setEditingId(item._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this inventory record?")) return;
    await api.delete(`/inventory/${id}`);
    fetchInventory();
  };

  return (
    <div>
      <h2>Inventory Management</h2>
      {error && <p className="error-text">{error}</p>}

      <form className="card inline-form" onSubmit={handleSubmit}>
        <input
          placeholder="Item name (e.g. Flour)"
          required
          value={form.itemName}
          onChange={(e) => setForm({ ...form, itemName: e.target.value })}
        />
        <input
          placeholder="Unit (kg, litre, piece...)"
          required
          value={form.unit}
          onChange={(e) => setForm({ ...form, unit: e.target.value })}
        />
        <input
          type="number"
          placeholder="Quantity"
          required
          min={0}
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />
        <input
          type="number"
          placeholder="Reorder level"
          min={0}
          value={form.reorderLevel}
          onChange={(e) => setForm({ ...form, reorderLevel: e.target.value })}
        />
        <button className="btn btn-primary" type="submit">
          {editingId ? "Update" : "Add"} Item
        </button>
        {editingId && (
          <button type="button" className="btn btn-outline" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Unit</th>
            <th>Quantity</th>
            <th>Reorder Level</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item) => (
            <tr key={item._id}>
              <td>{item.itemName}</td>
              <td>{item.unit}</td>
              <td>{item.quantity}</td>
              <td>{item.reorderLevel}</td>
              <td className={item.quantity <= item.reorderLevel ? "stock-out" : "stock-ok"}>
                {item.quantity <= item.reorderLevel ? "Low Stock" : "OK"}
              </td>
              <td>
                <button className="btn btn-outline" onClick={() => handleEdit(item)}>
                  Edit
                </button>{" "}
                <button className="btn btn-danger" onClick={() => handleDelete(item._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryManagement;
