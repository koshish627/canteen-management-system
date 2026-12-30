import { useEffect, useState } from "react";
import api from "../../api/axios";

const emptyForm = {
  name: "",
  category: "",
  price: "",
  description: "",
  image: "",
  stockQuantity: "",
  isAvailable: true,
};

const MenuManagement = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const fetchAll = async () => {
    const [menuRes, catRes] = await Promise.all([api.get("/menu"), api.get("/categories")]);
    setItems(menuRes.data);
    setCategories(catRes.data);
  };

  useEffect(() => {
    fetchAll();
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
        ...form,
        price: Number(form.price),
        stockQuantity: Number(form.stockQuantity),
      };
      if (editingId) {
        await api.put(`/menu/${editingId}`, payload);
      } else {
        await api.post("/menu", payload);
      }
      resetForm();
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save menu item");
    }
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      category: item.category?._id || item.category,
      price: item.price,
      description: item.description,
      image: item.image,
      stockQuantity: item.stockQuantity,
      isAvailable: item.isAvailable,
    });
    setEditingId(item._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this menu item?")) return;
    await api.delete(`/menu/${id}`);
    fetchAll();
  };

  return (
    <div>
      <h2>Menu Management</h2>
      {error && <p className="error-text">{error}</p>}

      <form className="card grid-form" onSubmit={handleSubmit}>
        <input
          placeholder="Food name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <select
          required
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Price"
          required
          min={0}
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          type="number"
          placeholder="Stock quantity"
          required
          min={0}
          value={form.stockQuantity}
          onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })}
        />
        <input
          placeholder="Image URL (optional)"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={form.isAvailable}
            onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
          />
          Available
        </label>
        <div>
          <button className="btn btn-primary" type="submit">
            {editingId ? "Update" : "Add"} Item
          </button>{" "}
          {editingId && (
            <button type="button" className="btn btn-outline" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.category?.name}</td>
              <td>Rs. {item.price}</td>
              <td>{item.stockQuantity}</td>
              <td>{item.isAvailable ? "Yes" : "No"}</td>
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

export default MenuManagement;
