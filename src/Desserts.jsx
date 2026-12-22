import React from "react";
import "./Desserts.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import 'react-toastify/dist/ReactToastify.css';
import { toast, ToastContainer } from "react-toastify";

function Desserts() {

  const desserts = [
    { id: 1, name: "Chocolate Cake", price: 250, quantity: "1 Kg", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },

    { id: 2, name: "Ice Cream", price: 100, quantity: "1 Cup", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },

    { id: 3, name: "Cup Cake", price: 80, quantity: "2 Pieces", image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500" },

    { id: 4, name: "Donuts", price: 120, quantity: "2 Pieces", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500" },

    { id: 5, name: "Strawberry Cake", price: 300, quantity: "1 Kg", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500" },

    { id: 6, name: "Brownies", price: 150, quantity: "4 Pieces", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },

    { id: 7, name: "Waffles", price: 180, quantity: "2 Pieces", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500" },

    { id: 8, name: "Cheesecake", price: 220, quantity: "500 Grams", image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=500" },

    { id: 9, name: "Macarons", price: 160, quantity: "6 Pieces", image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500" },

    { id: 10, name: "Gulab Jamun", price: 90, quantity: "6 Pieces", image: "https://images.unsplash.com/photo-1666190092159-2f0d7a5b3c2e?w=500" },

    { id: 11, name: "Chocolate Cookies", price: 100, quantity: "250 Grams", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500" },

    { id: 12, name: "Pancakes", price: 150, quantity: "3 Pieces", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500" },

    { id: 13, name: "Chocolate Mousse", price: 130, quantity: "1 Cup", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500" },

    { id: 14, name: "Pudding", price: 110, quantity: "1 Cup", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },

    { id: 15, name: "Fruit Salad", price: 90, quantity: "1 Bowl", image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500" },

    { id: 16, name: "Apple Pie", price: 180, quantity: "2 Pieces", image: "https://images.unsplash.com/photo-1562007908-17c67e878c6b?w=500" },

    { id: 17, name: "Red Velvet Cake", price: 350, quantity: "1 Kg", image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=500" },

    { id: 18, name: "Churros", price: 140, quantity: "5 Pieces", image: "https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=500" },

    { id: 19, name: "Tiramisu", price: 200, quantity: "1 Cup", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500" },

    { id: 20, name: "Chocolate Donut", price: 70, quantity: "1 Piece", image: "https://images.unsplash.com/photo-1527515545081-5db817172677?w=500" }
  ];

  let dispatch = useDispatch();

  return (
    <div className="desserts-container">

      <ToastContainer position="top-center" autoClose={5000} />

      <div className="desserts-grid">

        {desserts.map((item) => (

          <div className="desserts-card" key={item.id}>

            <div className="desserts-image">

              <img src={item.image} alt={item.name} />

              <span className="fresh-badge">Fresh</span>

            </div>

            <div className="desserts-details">

              <h3>{item.name}</h3>

              <p>{item.quantity}</p>

              <div className="desserts-footer">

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

export default Desserts;
