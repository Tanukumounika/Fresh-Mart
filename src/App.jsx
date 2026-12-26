
// Importing routing commands from react-router-dom
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";

// Importing different page components
import Home from "./Home.jsx";         // Home page
import Veg from "./Veg.jsx";           // Vegetables page
import NonVeg from "./NonVeg.jsx";     // Non-Vegetables page
import AboutUs from "./AboutUs.jsx";   // About Us page
import Cart from "./Cart.jsx";         // Shopping Cart page

// useSelector is used to access Redux store data
import { useSelector } from "react-redux";

import "./App.css";                    // Importing CSS file for styling

import Register from "./Register.jsx"; // Registration page
import Login from "./Login.jsx";       // Login page
import Desserts from "./Desserts.jsx"; // Desserts page
import Drinks from "./Drinks.jsx";     // Drinks page


// Creating Navbar component
function Navbar() {

  // useSelector gets cart data from Redux store
  const cartItems = useSelector((state) => state.cart);

  // useLocation gets the current URL path
  const location = useLocation();

  // JSON.parse converts JSON string into JavaScript object
  // localStorage.getItem gets logged-in user details
  let user = JSON.parse(localStorage.getItem("loggedInUser"));

  // Creating logout function using arrow function
  let logoutLogics = () => {

    // removeItem removes logged-in user data from localStorage
    localStorage.removeItem("loggedInUser");

    // reload refreshes the current webpage
    window.location.reload();
  }


  // return displays JSX content on the screen
  return (

    // Header represents the top section of the website
    <header className="main-navbar">

      {/* Link navigates to Home page */}
      <Link to="/home" className="nav-logo">
        Fresh<span>Mart</span>
      </Link>


      {/* Navigation section */}
      <nav className="nav-menu">

        {/* Home navigation link */}
        <Link
          to="/home"

          // Checks current URL and applies active class
          className={location.pathname === "/home" ? "active" : ""}
        >
          Home
        </Link>


        {/* Vegetables navigation link */}
        <Link
          to="/veg"
          className={location.pathname === "/veg" ? "active" : ""}
        >
          Veg
        </Link>


        {/* Non-Vegetables navigation link */}
        <Link
          to="/nonveg"
          className={location.pathname === "/nonveg" ? "active" : ""}
        >
          Non-Veg
        </Link>


        {/* Desserts navigation link */}
        <Link
          to="/desserts"
          className={location.pathname === "/desserts" ? "active" : ""}
        >
          Desserts
        </Link>


        {/* Drinks navigation link */}
        <Link
          to="/drinks"
          className={location.pathname === "/drinks" ? "active" : ""}
        >
          Drinks
        </Link>


        {/* About Us navigation link */}
        <Link
          to="/aboutus"
          className={location.pathname === "/aboutus" ? "active" : ""}
        >
          About Us
        </Link>


        {/* Cart navigation link */}
        <Link
          to="/cart"
          className={location.pathname === "/cart" ? "active cart-link" : "cart-link"}
        >
          {/* cartItems.length counts cart array entries */}
          🛒 Cart ({cartItems.length})
        </Link>


        {/* Register navigation link */}
        <Link to="/register" className="nav-link">
          <span>Register</span>
        </Link>


        {/* Conditional rendering using ternary operator */}
        {/* If user exists, display Welcome and Logout */}
        {/* Otherwise, display Login */}

        {user ? (
          <>
            {/* Displays logged-in user's email */}
            <span>Welcome {user.email}</span>

            {/* onClick calls logoutLogics function when clicked */}
            <button onClick={logoutLogics}>Logout</button>
          </>

        ) : (

          // If user is not logged in, display Login link
          <Link to="/login" className="nav-link">
            <span>Login</span>
          </Link>

        )}

      </nav>

    </header>
  );
}



// Creating main App component
function App() {

  // return displays the complete application
  return (

    // BrowserRouter enables page navigation without full page reload
    <BrowserRouter>

      {/* Displays Navbar on the website */}
      <Navbar />


      {/* Routes contains all page routes */}
      <Routes>

        {/* Route connects URL path with corresponding component */}

        <Route path="/" element={<Home />} />

        <Route path="/home" element={<Home />} />

        <Route path="/veg" element={<Veg />} />

        <Route path="/nonveg" element={<NonVeg />} />

        <Route path="/desserts" element={<Desserts />} />

        <Route path="/drinks" element={<Drinks />} />

        <Route path="/aboutus" element={<AboutUs />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

      </Routes>

    </BrowserRouter>
  );
}


// Exporting App component
// Allows other files to import and use App
export default App;
