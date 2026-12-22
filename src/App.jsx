
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";

import Home from "./Home.jsx";
import Veg from "./Veg.jsx";
import NonVeg from "./NonVeg.jsx";
import AboutUs from "./AboutUs.jsx";
import Cart from "./Cart.jsx";

import { useSelector } from "react-redux";
import "./App.css";
import Register from "./Register.jsx";
import Login from "./Login.jsx";
import Desserts from "./Desserts.jsx";
import Drinks from "./Drinks.jsx";


function Navbar() {
  const cartItems = useSelector((state) => state.cart);
  const location = useLocation();
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  let logoutLogics = () =>{
     // Remove logged in user
    localStorage.removeItem("loggedInUser");

    // Refresh page
    window.location.reload();
  }

  return (
    <header className="main-navbar">

      <Link to="/home" className="nav-logo">
        Fresh<span>Mart</span>
      </Link>

      <nav className="nav-menu">

        <Link
          to="/home"
          className={location.pathname === "/home" ? "active" : ""}
        >
          Home
        </Link>

        <Link
          to="/veg"
          className={location.pathname === "/veg" ? "active" : ""}
        >
          Veg
        </Link>

        <Link
          to="/nonveg"
          className={location.pathname === "/nonveg" ? "active" : ""}
        >
          Non-Veg
        </Link>

        <Link
          to="/desserts"
          className={location.pathname === "/desserts" ? "active" : ""}
        >
          Desserts
        </Link>

        <Link
          to="/drinks"
          className={location.pathname === "/drinks" ? "active" : ""}
        >
          Drinks
        </Link>

        <Link
          to="/aboutus"
          className={location.pathname === "/aboutus" ? "active" : ""}
        >
          About Us
        </Link>


        <Link
          to="/cart"
          className={location.pathname === "/cart" ? "active cart-link" : "cart-link"}
        >
          🛒 Cart ({cartItems.length})
        </Link>

        <Link to="/register" className="nav-link">
            <span>Register</span>
        </Link>
         {user ? (
              <>
                <span>Welcome {user.email}</span>
		           <button onClick={logoutLogics}>Logout</button>
               </>
            ): (
            <Link to="/login" className="nav-link">
              <span>Login</span>
            </Link>
            )}
           

      </nav>

    </header>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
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

export default App;
