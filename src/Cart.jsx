import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart, decrementCart, incrementCart, removeFromCart } from "./CartSlice";
import "./Cart.css";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";

function Cart() {

  let cartItems = useSelector((globalState) => globalState.cart || []);
  let dispatch = useDispatch();

  return (
    <div className="cart-container">

      <h1>🛒 My Cart Details</h1>
      <ToastContainer position="top-right" autoClose={5000} />


<button onClick={() => {dispatch(clearCart());toast.error(`Cart Clear....!`);}}>  
                Clear Cart
              </button>
      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (

        cartItems.map((item) => (

          <div className="cart-item" key={item.id}>

            <h3>Product Name: {item.name}</h3>

            <h3>Price: ₹{item.price}</h3>

            <h3>Quantity: {item.quantity}</h3>

            <h3>
              Total Price: ₹{item.price * item.quantity}
            </h3>


            <button onClick={() => {dispatch(removeFromCart(item));toast.error(`Product ${item.name} removed from cart successfully!`);}}>  
                Remove
              </button>
            <button onClick={() => {dispatch(incrementCart(item));toast.error(`Product ${item.name} Increment to cart successfully!`);}}>  
                +
              </button>
              <button onClick={() => {dispatch(decrementCart(item));toast.error(`Product ${item.name} Decrement from cart successfully!`);}}>  
                -
              </button>
          </div>

          

        ))

      )}

    </div>
  );
}

export default Cart;