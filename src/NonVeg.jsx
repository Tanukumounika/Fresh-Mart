
// Importing React library
import React from "react";

// Importing CSS file for Non-Veg page styling
import "./NonVeg.css";

// useDispatch is used to send actions to Redux store
import { useDispatch } from "react-redux";

// Importing addToCart action from CartSlice
import { addToCart } from "./CartSlice";

// Importing Toastify CSS for notification styling
import 'react-toastify/dist/ReactToastify.css';

// toast displays notification messages
// ToastContainer displays notifications on the screen
import { toast, ToastContainer } from "react-toastify";


// Creating NonVeg component
function NonVeg() {

  // Creating nonVegetables array
  // Array stores Non-Veg product details in object format
  const nonVegetables = [

    {
      // id represents unique product ID
      // name represents product name
      // price represents product price
      // image represents product image URL

      id: 21,
      name: "Chicken",
      price: 220,
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },

    {
      id: 22,
      name: "Mutton",
      price: 750,
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
    },

    {
      id: 23,
      name: "Fish",
      price: 180,
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },

    {
      id: 24,
      name: "Prawns",
      price: 350,
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    },

    {
      id: 25,
      name: "Eggs",
      price: 70,
      image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500"
    },

    {
      id: 26,
      name: "Crab",
      price: 450,
      image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500"
    },

    {
      id: 27,
      name: "Chicken Wings",
      price: 250,
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500"
    },

    {
      id: 28,
      name: "Salmon Fish",
      price: 550,
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500"
    },

    {
      id: 29,
      name: "Duck Meat",
      price: 400,
      image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500"
    },

    {
      id: 30,
      name: "Chicken Breast",
      price: 280,
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },

    {
      id: 31,
      name: "Squid",
      price: 320,
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },

    {
      id: 32,
      name: "Turkey",
      price: 500,
      image: "https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=500"
    },

    {
      id: 33,
      name: "Rohu Fish",
      price: 200,
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },

    {
      id: 34,
      name: "Boiled Eggs",
      price: 80,
      image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500"
    },

    {
      id: 35,
      name: "Lobster",
      price: 900,
      image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500"
    },

    {
      id: 36,
      name: "Chicken Drumsticks",
      price: 260,
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500"
    },

    {
      id: 37,
      name: "Pomfret Fish",
      price: 400,
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500"
    },

    {
      id: 38,
      name: "Keema",
      price: 300,
      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
    },

    {
      id: 39,
      name: "Chicken Liver",
      price: 150,
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },

    {
      id: 40,
      name: "Fish Fillet",
      price: 350,
      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    }

  ];


  // useDispatch connects component with Redux
  // dispatch sends actions to Redux store
  let dispatch = useDispatch();


  // return displays JSX content on the webpage
  return (

    // Main container for Non-Veg page
    <div className="nonveg-container">


      {/* ToastContainer displays notification messages */}
      {/* position sets notification location */}
      {/* autoClose sets notification closing time */}
      <ToastContainer position="top-center" autoClose={5000} />


      {/* Grid container displays all Non-Veg products */}
      <div className="nonveg-grid">


        {/* map() loops through all products in nonVegetables array */}
        {/* item represents the current product */}
        {nonVegetables.map((item) => (


          // key gives unique identity to each product
          <div className="nonveg-card" key={item.id}>


            {/* Product image section */}
            <div className="nonveg-image">


              {/* src displays product image */}
              {/* alt provides alternative text for image */}
              <img src={item.image} alt={item.name} />


              {/* Displays Fresh badge */}
              <span className="nonveg-badge">Fresh</span>


            </div>


            {/* Product details section */}
            <div className="nonveg-details">


              {/* Displays product name */}
              <h3>{item.name}</h3>


              {/* Displays product description */}
              <p>Fresh and Quality Products</p>


              {/* Price and button section */}
              <div className="nonveg-footer">


                {/* Displays product price */}
                <h3>₹{item.price}</h3>


                {/* onClick executes when Add to Cart button is clicked */}
                <button
                  onClick={() => {

                    // dispatch sends addToCart action to Redux
                    // item contains selected Non-Veg product details
                    dispatch(addToCart(item));


                    // toast.success displays success notification
                    // Template literals insert product name dynamically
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


// Exporting NonVeg component
// Allows App.jsx to import and use NonVeg component
export default NonVeg;
