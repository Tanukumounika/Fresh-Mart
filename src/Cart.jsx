
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import emailjs from "@emailjs/browser";
import {
  clearCart,
  decrementCart,
  incrementCart,
  removeFromCart,
} from "./CartSlice";

import "./Cart.css";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import QRCode from "react-qr-code";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";

function Cart() {
  const cartItems = useSelector((globalState) => globalState.cart || []);
  const dispatch = useDispatch();

  const [customerEmail, setCustomerEmail] = useState("");

  // Calculate total amount
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Remove product
  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id));
    toast.success(`${item.name} removed from cart!`);
  };

  // Increase quantity
  const handleIncrement = (item) => {
    dispatch(incrementCart(item.id));
    toast.success(`${item.name} quantity increased!`);
  };

  // Decrease quantity
  const handleDecrement = (item) => {
    dispatch(decrementCart(item.id));
    toast.info(`${item.name} quantity decreased!`);
  };

  // Clear cart
  const handleClearCart = () => {
    dispatch(clearCart());
    toast.error("Cart cleared successfully!");
  };

  // Checkout and send email
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    if (!customerEmail.trim()) {
      toast.error("Please enter your email!");
      return;
    }

    const templateParams = {
      order_id: "ORDER123",
      email: customerEmail,

      orders: cartItems
        .map(
          (item) =>
            `${item.name} - Quantity: ${item.quantity} - Price: ₹${(
              item.price * item.quantity
            ).toFixed(2)}`
        )
        .join("\n"),

      cost: {
        shipping: 50,
        tax: 100,
        total: (totalAmount + 150).toFixed(2),
      },
    };

    emailjs
      .send(
        "service_p964h9m",
        "template_vkuc4ai",
        templateParams,
        "8Icix0-nLWlHCzRpc"
      )
      .then(() => {
         Swal.fire({
      icon: "success",
		
      title: "✅ Order Placed!",
      text: `Your order has been placed successfully.\nOrder ID: ${12345}`,

	  showConfirmButton: true,
	  confirmButtonText: "Track Order",
	  confirmButtonColor: "#2563eb", 
	  
	  showCancelButton: true,
      cancelButtonText: "Close",
      cancelButtonColor: "#ef4444", 

	  timer: 3000, 
      timerProgressBar: true,
    })
.then(() => {

  for (let i = 0; i < 60; i++) {

    const butterfly = document.createElement("div");

    butterfly.innerHTML = "🦋";
    butterfly.style.position = "fixed";
    butterfly.style.left = Math.random() * 100 + "vw";
    butterfly.style.bottom = "-60px";
    butterfly.style.fontSize = (25 + Math.random() * 30) + "px";
    butterfly.style.zIndex = "9999";
    butterfly.style.pointerEvents = "none";

    document.body.appendChild(butterfly);

    const duration = 8000 + Math.random() * 7000;

    butterfly.animate(
      [
        { transform: "translate(0, 0) rotate(0deg)" },

        {
          transform: `translate(${Math.random() * 150 - 75}px, -40vh) rotate(180deg)`
        },

        {
          transform: `translate(${Math.random() * 200 - 100}px, -110vh) rotate(360deg)`
        }
      ],
      {
        duration: duration,
        easing: "ease-in-out",
        fill: "forwards"
      }
    );

    setTimeout(() => {
      butterfly.remove();
    }, duration);

  }

})
})
      .catch((error) => {
        console.log("Email Error:", error);
        toast.error("Email sending failed!");
      });
  };

  return (
    <div className="cart-container">
      <ToastContainer position="top-right" autoClose={3000} />

      <h1>🛒 My Cart Details</h1>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <h3>Product Name: {item.name}</h3>

              <h3>Price: ₹{item.price}</h3>

              <h3>Quantity: {item.quantity}</h3>

              <h3>
                Total Price: ₹{item.price * item.quantity}
              </h3>

              <button onClick={() => handleIncrement(item)}>
                +
              </button>

              <button onClick={() => handleDecrement(item)}>
                -
              </button>

              <button onClick={() => handleRemove(item)}>
                Remove
              </button>
            </div>
          ))}

          <h2>Total Amount: ₹{totalAmount}</h2>

          <button onClick={handleClearCart}>
            Clear Cart
          </button>

          <h3>📧 Enter your Gmail to receive order confirmation</h3>

          <input
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            placeholder="you@example.com"
          />

          <button onClick={handleCheckout}>
            ✅ Checkout & Send Email
          </button>

          <h3>Scan QR Code to Pay</h3>

          <QRCode
            value={`upi://pay?pa=9346376201@axl&pn=MounikaStore&am=${totalAmount.toFixed(
              2
            )}&cu=INR`}
          />
        </>
      )}
    </div>
  );
}

export default Cart;
