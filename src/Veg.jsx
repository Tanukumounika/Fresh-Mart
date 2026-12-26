
// Importing React library
import React from "react";

// Importing CSS file for Vegetables page styling
import "./Veg.css";

// useDispatch is used to send actions to Redux store
import { useDispatch } from "react-redux";

// Importing addToCart action from CartSlice
import { addToCart } from "./CartSlice";

// Importing Toastify CSS for notification styling
import 'react-toastify/dist/ReactToastify.css';

// toast is used to display notification messages
// ToastContainer displays notifications on the screen
import { toast, ToastContainer } from "react-toastify";


// Creating Veg component
function Veg() {

  // Creating vegetables array
  // Array stores vegetable details in object format
  const vegetables = [

    // id = unique product ID
    // name = vegetable name
    // price = vegetable price
    // image = vegetable image URL

    { id: 1, name: "Tomato", price: 30, image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500" },

    { id: 2, name: "Potato", price: 35, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500" },

    { id: 3, name: "Onion", price: 40, image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500" },

    { id: 4, name: "Carrot", price: 50, image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500" },

    { id: 5, name: "Broccoli", price: 80, image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500" },

    { id: 6, name: "Cabbage", price: 35, image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500" },

    { id: 7, name: "Cauliflower", price: 45, image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=500" },

    { id: 8, name: "Capsicum", price: 60, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500" },

    { id: 9, name: "Green Chilli", price: 20, image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=500" },

    { id: 10, name: "Cucumber", price: 30, image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500" },

    { id: 11, name: "Brinjal", price: 40, image: "https://images.unsplash.com/photo-1654768800469-0c5e92d91e91?w=500" },

    { id: 12, name: "Spinach", price: 25, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500" },

    { id: 13, name: "Beetroot", price: 35, image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=500" },

    { id: 14, name: "Radish", price: 30, image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500" },

    { id: 15, name: "Ladies Finger", price: 45, image: "https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=500" },

    { id: 16, name: "Pumpkin", price: 40, image: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=500" },

    { id: 17, name: "Green Peas", price: 55, image: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=500" },

    { id: 18, name: "Garlic", price: 70, image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=500" },

    { id: 19, name: "Ginger", price: 40, image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f3?w=500" },

    { id: 20, name: "Sweet Corn", price: 50, image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=500" }

  ];


  // useDispatch connects component with Redux dispatch function
  // dispatch is used to send actions to Redux store
  let dispatch = useDispatch();


  // return displays JSX content on the webpage
  return (

    // Main container for vegetables page
    <div className="veg-container">


      {/* ToastContainer displays notification messages */}
      {/* position sets notification location */}
      {/* autoClose sets notification closing time in milliseconds */}
      <ToastContainer position="top-center" autoClose={5000} />


      {/* Grid container displays all vegetable cards */}
      <div className="veg-grid">


        {/* map() loops through every vegetable in the array */}
        {/* item represents the current vegetable object */}
        {vegetables.map((item) => (


          // key provides a unique identity to each product
          <div className="veg-card" key={item.id}>


            {/* Vegetable image section */}
            <div className="veg-image">


              {/* src displays image using image URL */}
              {/* alt provides alternative text for image */}
              <img src={item.image} alt={item.name} />


              {/* Fresh badge displays Fresh text */}
              <span className="fresh-badge">Fresh</span>


            </div>


            {/* Vegetable details section */}
            <div className="veg-details">


              {/* Displays vegetable name */}
              <h3>{item.name}</h3>


              {/* Displays vegetable quantity if available */}
              <p>{item.quantity}</p>


              {/* Price and button section */}
              <div className="veg-footer">


                {/* Displays vegetable price */}
                {/* ₹ is Indian currency symbol */}
                <h3>₹{item.price}</h3>


                {/* onClick executes code when button is clicked */}
                <button onClick={() => {

                  // dispatch sends addToCart action to Redux store
                  // item contains selected vegetable details
                  dispatch(addToCart(item));


                  // toast.success displays success notification
                  // Template literals insert vegetable name dynamically
                  toast.success(`Product ${item.name} added to cart successfully!`);

                }}>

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


// Exporting Veg component
// Allows App.jsx to import and use Veg component
export default Veg;