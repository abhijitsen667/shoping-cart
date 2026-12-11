import React from "react";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  return (
    <CartProvider>
      <Header />

      <main className="container">
        <ProductList />
        <Cart />
      </main>

      <footer className="footer">
        <p>© 2026 ShopEasy | Online Shopping Cart</p>
      </footer>
    </CartProvider>
  );
}

export default App;