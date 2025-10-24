import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  const pizzas = [
    { 
      name: "Focaccia", 
      image: "/pizzas/focaccia.jpg", 
      description: "A soft, fluffy Italian bread topped with olive oil and herbs." 
    },
    { 
      name: "Funghi", 
      image: "/pizzas/funghi.jpg", 
      description: "Classic mushroom pizza with mozzarella and tomato sauce." 
    },
    { 
      name: "Margherita", 
      image: "/pizzas/margherita.jpg", 
      description: "Traditional pizza with tomato, mozzarella, and fresh basil." 
    },
    { 
      name: "Prosciutto", 
      image: "/pizzas/prosciutto.jpg", 
      description: "Delicious pizza topped with ham and mozzarella cheese." 
    },
    { 
      name: "Salamino", 
      image: "/pizzas/salamino.jpg", 
      description: "Spicy salami slices on a cheesy tomato base." 
    },
    { 
      name: "Spinaci", 
      image: "/pizzas/spinaci.jpg", 
      description: "Healthy spinach pizza with garlic, cheese, and olive oil." 
    },
  ];

  const pizzaStyle = {
    border: "1px solid #ccc",
    padding: "10px",
    margin: "15px",
    display: "inline-block",
    width: "500px",
    textAlign: "center",
    borderRadius: "8px",
    boxShadow: "2px 2px 8px #2222"
  };

  const buttonStyle = {
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "5px"
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Welcome to my Pizza Store...</h1>

      {pizzas.map((pizza, index) => (
        <div key={index} style={pizzaStyle}>
          <h2>{pizza.name}</h2>
          <img src={pizza.image} alt={pizza.name} width="500" />
          <p>{pizza.description}</p>
          <button 
            style={buttonStyle} 
            onClick={() => alert(`You ordered a ${pizza.name}!`)}
          >
            Order Now
          </button>
        </div>
      ))}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
