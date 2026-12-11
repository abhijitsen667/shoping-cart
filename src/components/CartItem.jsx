import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartItem({ item }) {
  const { dispatch } = useContext(CartContext);

  return (
    <div className="cart-item">
      <div>
        <h4>{item.name}</h4>
        <p>₹{item.price} × {item.quantity}</p>
        <strong>₹{item.price * item.quantity}</strong>
      </div>

      <div className="quantity-controls">
        <button
          onClick={() =>
            dispatch({
              type: "DECREASE_QUANTITY",
              payload: item.id
            })
          }
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() =>
            dispatch({
              type: "INCREASE_QUANTITY",
              payload: item.id
            })
          }
        >
          +
        </button>
      </div>

      <button
        className="remove-btn"
        onClick={() =>
          dispatch({
            type: "REMOVE_ITEM",
            payload: item.id
          })
        }
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;