import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const products = [
  { id: 1, name: "Wireless Headphones", price: 1499, image: "🎧" },
  { id: 2, name: "Smart Watch", price: 2499, image: "⌚" },
  { id: 3, name: "Laptop Bag", price: 899, image: "🎒" },
  { id: 4, name: "Bluetooth Speaker", price: 1299, image: "🔊" },
  { id: 5, name: "Keyboard", price: 799, image: "⌨️" },
  { id: 6, name: "Gaming Mouse", price: 599, image: "🖱️" }
];

function ProductList() {
  const { dispatch } = useContext(CartContext);

  return (
    <section className="products-section">
      <h2>Our Products</h2>

      <div className="product-grid">
        {products.map(product => (
          <div className="product-card" key={product.id}>
            <div className="product-image">{product.image}</div>

            <h3>{product.name}</h3>

            <p className="price">₹{product.price}</p>

            <button
              onClick={() =>
                dispatch({
                  type: "ADD_TO_CART",
                  payload: product
                })
              }
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductList;
