import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const categories = ["all", "veg", "non-veg"];

export default function MenuApp() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await axios.get("https://muthumess.in/menu.json");
        setMenuItems(response.data);
      } catch (err) {
        setError("Failed to load menu items.");
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  if (loading) return <p className="center">Loading menu...</p>;
  if (error) return <p className="center error">{error}</p>;

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">🍽️ Muthu Mess</h1>
        <nav className="tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`tab ${activeTab === cat ? "active" : ""}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat === "all" ? "All Items" : cat}
            </button>
          ))}
        </nav>
      </header>

      <div className="grid">
        {menuItems
          .filter((item) => activeTab === "all" || item.category === activeTab)
          .map((item) => (
            <div key={item.id} className="menu-card">
              <div className="menu-card-img-wrapper">
                <img src={item.image_url} alt={item.name} className="menu-card-img" />
              </div>
              <div className="menu-card-body">
                <h2 className="menu-card-title">{item.name}</h2>
                <p className="menu-card-price">₹{item.price} / {item.unit}</p>
                <span className={`badge ${item.category}`}>{item.category}</span>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
