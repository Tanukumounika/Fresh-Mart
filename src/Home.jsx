
// Importing React and useState Hook
import React, { useState } from "react";

// useNavigate is used for navigation through JavaScript
// Link is used to navigate between pages without refreshing
import { useNavigate, Link } from "react-router-dom";

// Importing Home page CSS file
import "./Home.css";


// Creating Home component
function Home() {

  // useState creates a state variable to store search input
  // search = current search value
  // setSearch = function used to update search value
  // "" = initial empty value
  const [search, setSearch] = useState("");


  // useNavigate is used to navigate from one page to another
  const navigate = useNavigate();


  // Creating arrow function for navigation
  // path receives the URL of the page
  const goTo = (path) => {

    // navigate opens the specified page
    navigate(path);
  };


  // Creating categories array
  // Array stores multiple category objects
  const categories = [

    {
      // Category name
      name: "Fresh Vegetables",

      // Category description
      description: "Farm fresh vegetables for your family",

      // Image URL
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&auto=format&fit=crop",

      // Navigation path
      path: "/veg",

      // Button text
      button: "Explore Vegetables",

      // CSS class name
      className: "home-veg"
    },

    {
      name: "Fresh Non-Veg",

      description: "Quality meat, fish and seafood",

      image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=700&auto=format&fit=crop",

      path: "/nonveg",

      button: "Explore Non-Veg",

      className: "home-nonveg"
    }
  ];


  // Creating popular products array
  // Stores popular category details
  const popular = [

    {
      name: "Vegetables",

      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop",

      path: "/veg"
    },

    {
      name: "Chicken",

      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&auto=format&fit=crop",

      path: "/nonveg"
    },

    {
      name: "Fresh Fish",

      image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500&auto=format&fit=crop",

      path: "/nonveg"
    },

    {
      name: "Fresh Greens",

      image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&auto=format&fit=crop",

      path: "/veg"
    }
  ];


  // Creating search handling function
  // e represents the event object
  const handleSearch = (e) => {

    // preventDefault stops the form from refreshing the page
    e.preventDefault();


    // toLowerCase converts input into lowercase letters
    // trim removes extra spaces from beginning and ending
    const value = search.toLowerCase().trim();


    // Checks whether search input is empty
    // If empty, return stops the function
    if (!value) return;


    // some() checks whether at least one condition is true
    // includes() checks whether a word exists in the search input
    if (
      ["chicken", "mutton", "fish", "prawns", "crab", "egg", "meat"].some(
        word => value.includes(word)
      )
    ) {

      // If Non-Veg word is found, navigate to Non-Veg page
      goTo("/nonveg");

    } else {

      // Otherwise, navigate to Vegetables page
      goTo("/veg");
    }
  };


  // return displays JSX content on the webpage
  return (

    // Main container for the entire Home page
    <div className="hm-page">


      {/* NAVBAR SECTION */}

      {/* Header represents the top section */}
      <header className="hm-navbar">

        <div className="hm-nav-inner">


          {/* Link navigates to Home page */}
          <Link to="/home" className="hm-logo">

            TagoreVeera's <span>Fresh Mart</span>

            {/* small displays smaller text */}
            <small>FRESHNESS YOU CAN TRUST</small>

          </Link>


          {/* Location section */}
          <div className="hm-location">

            <span>DELIVERING TO</span>

            <strong>Your Location</strong>

          </div>


        </div>

      </header>



      {/* HERO SECTION */}

      <section className="hm-hero">

        {/* Overlay is used for background styling */}
        <div className="hm-hero-overlay"></div>


        {/* Hero content section */}
        <div className="hm-hero-content">


          <span className="hm-hero-label">
            YOUR DAILY FRESH MARKET
          </span>


          {/* h1 represents the main heading */}
          <h1>

            Fresh Food.
            <br /> {/* br is used to break the line */}

            Healthy Life.

          </h1>


          {/* p represents paragraph */}
          <p>

            Discover farm-fresh vegetables and quality
            non-veg products. Everything you need,
            delivered right to your doorstep.

          </p>


          {/* Buttons section */}
          <div className="hm-hero-buttons">


            {/* onClick executes function when button is clicked */}
            <button onClick={() => goTo("/veg")}>

              Start Shopping →

            </button>


            <button
              className="hm-outline-btn"

              // Navigates to Non-Veg page when clicked
              onClick={() => goTo("/nonveg")}
            >

              Explore Non-Veg

            </button>


          </div>


          {/* Trust information section */}
          <div className="hm-trust">

            <span>✓ Fresh Products</span>

            <span>✓ Quality Assured</span>

            <span>✓ Easy Shopping</span>

          </div>


        </div>

      </section>



      {/* SEARCH SECTION */}

      <section className="hm-search-section">

        <div className="hm-search-content">


          <div>

            <span>WHAT ARE YOU LOOKING FOR?</span>

            <h2>Find your fresh favourites</h2>

          </div>


          {/* form is used to collect search input */}
          {/* onSubmit executes handleSearch when submitted */}
          <form className="hm-search" onSubmit={handleSearch}>


            {/* Search icon */}
            <span className="hm-search-icon">⌕</span>


            {/* Input field for searching products */}
            <input

              // Input type is text
              type="text"

              // Placeholder displays hint inside input box
              placeholder="Search vegetables, chicken, fish..."

              // value connects input with search state
              value={search}

              // onChange updates search whenever user types
              // e.target.value gets the entered input value
              onChange={(e) => setSearch(e.target.value)}

            />


            {/* Conditional rendering */}
            {/* Displays Clear button only when search has a value */}
            {search && (

              <button

                // type button prevents form submission
                type="button"

                className="hm-clear"

                // Clears the search input
                onClick={() => setSearch("")}

              >

                ✕

              </button>

            )}


            {/* Submit button submits the search form */}
            <button type="submit" className="hm-search-btn">

              Search

            </button>


          </form>


        </div>

      </section>



      {/* CATEGORY SECTION */}

      <section className="hm-category-section">


        <div className="hm-heading">

          <div>

            <span>SHOP BY CATEGORY</span>

            <h2>What would you like today?</h2>

            <p>Fresh products selected for your everyday needs.</p>

          </div>

        </div>


        {/* Grid displays category cards */}
        <div className="hm-category-grid">


          {/* map() loops through every object in categories array */}
          {/* item represents current object */}
          {/* index represents current position */}
          {categories.map((item, index) => (


            <div

              // Template literals combine CSS classes dynamically
              className={`hm-category-card ${item.className}`}

              // key gives a unique identifier to each element
              key={index}

            >


              {/* Displays category image */}
              {/* src contains image URL */}
              {/* alt provides alternative image text */}
              <img src={item.image} alt={item.name} />


              <div className="hm-category-content">


                <span>FRESH COLLECTION</span>


                {/* Displays category name */}
                <h2>{item.name}</h2>


                {/* Displays category description */}
                <p>{item.description}</p>


                {/* Button navigates using the path stored in array */}
                <button onClick={() => goTo(item.path)}>

                  {item.button} →

                </button>


              </div>

            </div>


          ))}


        </div>

      </section>



      {/* OFFER BANNER SECTION */}

      <section className="hm-offer-section">


        <div className="hm-offer-content">


          <span>FRESH MART SPECIAL</span>


          <h2>

            Fresh Choices.
            <br />

            Better Prices.

          </h2>


          <p>

            Shop your daily essentials and enjoy
            great value on fresh products.

          </p>


          {/* Navigates to Vegetables page */}
          <button onClick={() => goTo("/veg")}>

            Shop Fresh Products →

          </button>


        </div>


        {/* Offer image section */}
        <div className="hm-offer-image">


          <img

            // Image URL
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop"

            // Alternative text for image
            alt="Fresh market vegetables"

          />


        </div>


      </section>



      {/* POPULAR PRODUCTS SECTION */}

      <section className="hm-popular-section">


        <div className="hm-heading">

          <div>

            <span>EXPLORE OUR STORE</span>

            <h2>Popular Categories</h2>

            <p>Discover fresh products from our store.</p>

          </div>

        </div>


        <div className="hm-popular-grid">


          {/* map() displays all popular category objects */}
          {popular.map((item, index) => (


            <div

              className="hm-popular-card"

              key={index}

              // Clicking card navigates to the specified page
              onClick={() => goTo(item.path)}

            >


              <div className="hm-popular-image">


                {/* Displays popular category image */}
                <img src={item.image} alt={item.name} />


              </div>


              {/* Displays category name */}
              <h3>{item.name}</h3>


              <span>Explore Now →</span>


            </div>


          ))}


        </div>

      </section>



      {/* WHY CHOOSE US SECTION */}

      <section className="hm-benefits">


        <div className="hm-heading">

          <span>WHY FRESH MART</span>

          <h2>Shopping Made Simple</h2>

        </div>


        {/* Benefits grid */}
        <div className="hm-benefit-grid">


          {/* First benefit card */}
          <div className="hm-benefit">

            <div>🌱</div>

            <h3>Fresh Quality</h3>

            <p>Fresh products for your everyday meals.</p>

          </div>


          {/* Second benefit card */}
          <div className="hm-benefit">

            <div>🚚</div>

            <h3>Home Delivery</h3>

            <p>Get your shopping delivered to your doorstep.</p>

          </div>


          {/* Third benefit card */}
          <div className="hm-benefit">

            <div>💚</div>

            <h3>Quality First</h3>

            <p>We care about the quality of every product.</p>

          </div>


        </div>

      </section>



      {/* FOOTER SECTION */}

      {/* footer represents the bottom section of website */}
      <footer className="hm-footer">


        <div className="hm-footer-main">


          {/* Footer brand information */}
          <div className="hm-footer-brand">

            <h2>TagoreVeera's <span>Fresh Mart</span></h2>

            <p>

              Your everyday destination for fresh
              vegetables and quality non-veg products.

            </p>

          </div>


          {/* Footer navigation links */}
          <div className="hm-footer-links">

            <h3>Quick Links</h3>

            {/* Link navigates to respective pages */}
            <Link to="/home">Home</Link>

            <Link to="/veg">Vegetables</Link>

            <Link to="/nonveg">Non-Veg</Link>

            <Link to="/aboutus">About Us</Link>

          </div>


          {/* Store information */}
          <div className="hm-footer-links">

            <h3>Our Store</h3>

            <p>Fresh Vegetables</p>

            <p>Fresh Meat</p>

            <p>Fish & Seafood</p>

          </div>


        </div>


        {/* Footer bottom copyright information */}
        <div className="hm-footer-bottom">

          © 2026 TagoreVeera's Fresh Mart. All Rights Reserved.

        </div>


      </footer>


    </div>

  );
}


// Exporting Home component
// Allows App.jsx and other files to import Home component
export default Home;
