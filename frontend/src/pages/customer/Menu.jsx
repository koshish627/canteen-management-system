import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useCart } from "../../context/CartContext.jsx";

const Menu = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const [message, setMessage] = useState("");

  const fetchCategories = async () => {
    const { data } = await api.get("/categories");
    setCategories(data);
  };

  const fetchItems = async () => {
    setLoading(true);
    const params = {};
    if (category) params.category = category;
    if (search) params.search = search;
    const { data } = await api.get("/menu", { params });
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, search]);

  const handleAdd = (item) => {
    addItem(item);
    setMessage(`${item.name} added to cart`);
    setTimeout(() => setMessage(""), 1500);
  };

  return (
    <div>
      <h2>Menu</h2>
      {message && <p className="success-text">{message}</p>}

      <div className="filters">
        <input
          placeholder="Search food items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading menu...</p>
      ) : (
        <div className="grid">
          {items.map((item) => (
            <div className="card menu-card" key={item._id}>
              {item.image && (
      <img 
        src={item.image} 
        alt={item.name} 
        className="menu-item-image" 
        style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px' }} 
      />
    )}
              <h3>{item.name}</h3>
              <p className="muted">{item.category?.name}</p>
              <p>{item.description}</p>
              <p className="price">Rs. {item.price}</p>
              <p className={item.isAvailable ? "stock-ok" : "stock-out"}>
                {item.isAvailable ? `In stock: ${item.stockQuantity}` : "Out of stock"}
              </p>
              <button
                className="btn btn-primary"
                disabled={!item.isAvailable}
                onClick={() => handleAdd(item)}
              >
                Add to Cart
              </button>
            </div>
          ))}
          {items.length === 0 && <p>No menu items found.</p>}
        </div>
      )}
    </div>
  );
};

export default Menu;
