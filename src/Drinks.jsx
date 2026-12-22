import React from "react";
import "./Drinks.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";

function Drinks() {

  const drinks = [
    { id: 1, name: "Orange Juice", price: 80, quantity: "500 ml", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" },

    { id: 2, name: "Mango Juice", price: 90, quantity: "500 ml", image: "https://images.unsplash.com/photo-1605027990121-3b5b5a7e2f2b?w=500" },

    { id: 3, name: "Apple Juice", price: 100, quantity: "500 ml", image: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=500" },

    { id: 4, name: "Watermelon Juice", price: 70, quantity: "500 ml", image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=500" },

    { id: 5, name: "Lemon Juice", price: 40, quantity: "300 ml", image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500" },

    { id: 6, name: "Pineapple Juice", price: 85, quantity: "500 ml", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500" },

    { id: 7, name: "Strawberry Milkshake", price: 120, quantity: "300 ml", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500" },

    { id: 8, name: "Chocolate Milkshake", price: 130, quantity: "300 ml", image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500" },

    { id: 9, name: "Vanilla Milkshake", price: 110, quantity: "300 ml", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500" },

    { id: 10, name: "Cold Coffee", price: 100, quantity: "300 ml", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500" },

    { id: 11, name: "Fresh Coconut Water", price: 50, quantity: "300 ml", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500" },

    { id: 12, name: "Pomegranate Juice", price: 110, quantity: "500 ml", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500" },

    { id: 13, name: "Grape Juice", price: 90, quantity: "500 ml", image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=500" },

    { id: 14, name: "Buttermilk", price: 30, quantity: "300 ml", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500" },

    { id: 15, name: "Lassi", price: 60, quantity: "300 ml", image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500" },

    { id: 16, name: "Green Tea", price: 40, quantity: "200 ml", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500" },

    { id: 17, name: "Cold Lemon Soda", price: 50, quantity: "300 ml", image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500" },

    { id: 18, name: "Blueberry Smoothie", price: 140, quantity: "300 ml", image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500" },

    { id: 19, name: "Avocado Smoothie", price: 150, quantity: "300 ml", image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500" },

    { id: 20, name: "Mixed Fruit Juice", price: 120, quantity: "500 ml", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500" }
  ];

  let dispatch = useDispatch();

  return (
    <div className="drinks-container">

      <ToastContainer position="top-center" autoClose={5000} />

      <div className="drinks-grid">

        {drinks.map((item) => (

          <div className="drinks-card" key={item.id}>

            <div className="drinks-image">

              <img src={item.image} alt={item.name} />

              <span className="fresh-badge">Fresh</span>

            </div>

            <div className="drinks-details">

              <h3>{item.name}</h3>

              <p>{item.quantity}</p>

              <div className="drinks-footer">

                <h3>₹{item.price}</h3>

                <button
                  onClick={() => {
                    dispatch(addToCart(item));
                    toast.success(`Product ${item.name} added to cart successfully!`);
                  }}
                >
                  Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Drinks;
