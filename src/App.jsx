import React, { useState } from "react";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "HP Laptop",
      price: "₹58,990",
      shortDesc: "Powerful and lightweight for daily use.",
      fullDesc:
        "HP Laptop features a 12th Gen Intel Core i5, 16GB RAM, and 512GB SSD. Perfect for students and professionals who need speed and performance.",
      image: "/laptop.png", // from public folder
    },
    {
      id: 2,
      name: "Sony Headphones",
      price: "₹7,499",
      shortDesc: "Wireless noise-cancelling headphones.",
      fullDesc:
        "Sony WH-CH720N Bluetooth headphones provide crystal-clear sound, 35-hour battery life, and noise cancellation for immersive listening.",
      image: "/headphones.png",
    },
    {
      id: 3,
      name: "Apple Watch SE",
      price: "₹29,900",
      shortDesc: "Stay fit and connected all day.",
      fullDesc:
        "Apple Watch SE tracks your workouts, heart rate, and notifications with precision. Stylish, durable, and easy to use.",
      image: "/watch.png",
    },
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="App">
      <h1>KL University Online Store</h1>
      <p className="subtitle">Click any product to view details</p>

      <div className="product-list">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => setSelectedProduct(product)}
          >
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">{product.price}</p>
            <p className="short-desc">{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup">
            <button
              className="close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="popup-img"
            />
            <h2>{selectedProduct.name}</h2>
            <p className="price">{selectedProduct.price}</p>
            <p>{selectedProduct.fullDesc}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
