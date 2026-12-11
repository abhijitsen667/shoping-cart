import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Header() {
  const { state } = useContext(CartContext);

  const totalItems = state.cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="header">
      <h1>ShopEasy</h1>
      <div className="header-cart">
        🛒 Cart ({totalItems})
      </div>
    </header>
  );
}

export default Header;