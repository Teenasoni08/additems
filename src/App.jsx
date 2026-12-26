import { useState } from "react";
import "./App.css";

function App() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);

  const addItem = (e) => {
    e.preventDefault();

    if (item.trim() === "") {
      alert("Please enter an item");
      return;
    }

    setItems([...items, item]);
    setItem("");
  };

  const clearItems = () => {
    setItems([]);
  };

  return (
    <div className="container">

      <div className="card">

        <h1>Add Items</h1>

        <form onSubmit={addItem}>
          <input
            type="text"
            placeholder="Enter item"
            value={item}
            onChange={(e) => setItem(e.target.value)}
          />

          <button type="submit" className="add-btn">
            Add Item
          </button>
        </form>

        <div className="item-list">

          <div className="list-header">
            <h2>Items List</h2>

            <button
              className="clear-btn"
              onClick={clearItems}
            >
              Clear All
            </button>
          </div>

          {items.length === 0 ? (
            <p className="empty">No items added yet</p>
          ) : (
            items.map((item, index) => (
              <div className="item" key={index}>
                {item}
              </div>
            ))
          )}

        </div>

      </div>

    </div>
  );
}

export default App;
