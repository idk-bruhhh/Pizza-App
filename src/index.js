import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

// Pizza data array
const pizzaData = [
  { name: "Focaccia", ingredients: "Olive oil, herbs", price: 8, image: "/pizzas/focaccia.jpg" },
  { name: "Margherita", ingredients: "Tomato, mozzarella, basil", price: 10, image: "/pizzas/margherita.jpg" },
  { name: "Spinaci", ingredients: "Spinach, garlic, cheese, olive oil", price: 12, image: "/pizzas/spinaci.jpg" },
  { name: "Salamino", ingredients: "Spicy salami, tomato, cheese", price: 14, image: "/pizzas/salamino.jpg" },
  { name: "Prosciutto", ingredients: "Ham, mozzarella", price: 13, image: "/pizzas/prosciutto.jpg" },
  { name: "Funghi", ingredients: "Mushrooms, mozzarella, tomato", price: 11, image: "/pizzas/funghi.jpg" },
];

function App() {
  const hours = new Date().getHours();
  const isOpen = hours >= 10 && hours < 22;

  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);

  const handleSearch = (e) => setSearchTerm(e.target.value);
  // updates searchTerm whenever the user types in something

  const toggleFavorite = (name) => {
    setFavorites((prev) =>
    //check if pizza is already in favourites
      prev.includes(name)
      //if yes, remove it from favourites (filter out)
      ? prev.filter((n) => n !== name)
       //if no, add it to favourites (... + new)
      : [...prev, name]
    );
  };

  const addToCart = (pizza) => {
    setCart((prev) => [...prev, pizza]); //add pizza to cart array
    alert(`${pizza.name} added to cart!`);
  };

  const filteredPizzas = pizzaData.filter((pizza) =>
    pizza.name.toLowerCase().includes(searchTerm.toLowerCase())
  ); //React then filters pizzaData based on this searchTerm (converted to lowercase for matching).

  return (
    <div className="container">
      <Header />
      {isOpen && <Tagline />}
      <SearchBar value={searchTerm} onChange={handleSearch} />
      <Menu
        pizzas={filteredPizzas}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        addToCart={addToCart}
      />
      <Footer isOpen={isOpen} cart={cart} />
    </div>
  );
}

// Header
function Header() {
  return (
    <div className="header">
      <h1>Welcome to the Pizza Shop</h1>
    </div>
  );
}

// Tagline
function Tagline() {
  return <p className="tagline">Authentic Italian Cuisine</p>;
}

// Search Bar
function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search pizzas..."
      value={value}
      onChange={onChange}
      className="search-bar"
      // value = what’s currently shown in the search input box. When the user types, onChange updates App’s searchTerm state.
    />
  );
}

// Menu
function Menu({ pizzas, favorites, toggleFavorite, addToCart }) {
  return (
    <div className="menu">
      <h2>Our Menu</h2>
      <div className="pizzas">
        {pizzas.map((pizza) => (
          <Pizza
            key={pizza.name}
            pizza={pizza}
            isFavorite={favorites.includes(pizza.name)}
            toggleFavorite={toggleFavorite}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

// Pizza component
function Pizza({ pizza, isFavorite, toggleFavorite, addToCart }) {
  return (
    <div className={`pizza`}>
      <img src={pizza.image} alt={pizza.name} />
      <div>
        <h3>{pizza.name}</h3>
        <p>{pizza.ingredients}</p>
        <span>${pizza.price}</span>
      </div>
      <div style={{ display: "flex", gap: "0.8rem" }}>
        <button onClick={() => addToCart(pizza)}>Add to Cart</button>
        <button
          onClick={() => toggleFavorite(pizza.name)}
          ClassName={isFavorite ? "favourite active" : "favourite"}
        >
          {isFavorite ? "❤️ Favorited" : "🤍 Favorite"}
        </button>
      </div>
    </div>
  );
}

// Footer
function Footer({ isOpen, cart }) {
  return (
    <div className="footer">
      {isOpen ? (
        <p>We're currently open! | Cart items: {cart.length}</p>
      ) : (
        <p>Sorry, we're closed</p>
      )}
    </div>
  );
}

// Render
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
