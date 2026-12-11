import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "./CartItem";

function Cart() {
  const { state, dispatch } = useContext(CartContext);
  const [couponInput, setCouponInput] = useState("");
  const [message, setMessage] = useState("");

  const subtotal = state.cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const discount = subtotal * state.couponDiscount / 100;

  const gst = (subtotal - discount) * 0.18;

  const grandTotal = subtotal - discount + gst;

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();

    if (code === "SAVE10") {
      dispatch({
        type: "APPLY_COUPON",
        payload: { code: "SAVE10", discount: 10 }
      });

      setMessage("10% discount applied successfully!");
    } else {
      setMessage("Invalid coupon code!");
    }
  };

  const removeCoupon = () => {
    dispatch({ type: "REMOVE_COUPON" });
    setCouponInput("");
    setMessage("Coupon removed.");
  };

  return (
    <section className="cart-section">
      <h2>Shopping Cart 🛒</h2>

      {state.cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty!</p>
      ) : (
        <>
          <div className="cart-list">
            {state.cart.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="coupon-box">
            <h3>Apply Coupon</h3>

            <input
              type="text"
              placeholder="Enter SAVE10"
              value={couponInput}
              onChange={e => setCouponInput(e.target.value)}
            />

            <button onClick={applyCoupon}>
              Apply Coupon
            </button>

            {state.couponCode && (
              <button className="remove-btn" onClick={removeCoupon}>
                Remove Coupon
              </button>
            )}

            <p>{message}</p>
          </div>

          <div className="bill">
            <h3>Order Summary</h3>

            <p>
              Subtotal:
              <strong> ₹{subtotal.toFixed(2)}</strong>
            </p>

            <p>
              Discount ({state.couponDiscount}%):
              <strong> -₹{discount.toFixed(2)}</strong>
            </p>

            <p>
              GST (18%):
              <strong> ₹{gst.toFixed(2)}</strong>
            </p>

            <hr />

            <h2>
              Grand Total: ₹{grandTotal.toFixed(2)}
            </h2>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;