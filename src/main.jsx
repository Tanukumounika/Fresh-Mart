// Import StrictMode from React
import { StrictMode } from "react";

// Import createRoot to display the React application in the browser
import { createRoot } from "react-dom/client";

// Import global CSS styles
import "./index.css";

// Import the main App component
import App from "./App.jsx";

// Import Provider from React Redux
import { Provider } from "react-redux";

// Import the Redux Store
import store from "./store.js";

// Find the HTML element with id="root"
// Render the React application inside that element
createRoot(document.getElementById("root")).render(
  // StrictMode helps identify potential problems in React
  <StrictMode>

    {/* Provider makes the Redux Store available to all components */}
    <Provider store={store}>

      {/* Display the main App component */}
      <App />

    </Provider>
  </StrictMode>,
);