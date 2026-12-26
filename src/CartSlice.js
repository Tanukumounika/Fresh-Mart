// Importing createSlice from Redux Toolkit
// createSlice creates Redux state, reducers and actions together
import { createSlice } from "@reduxjs/toolkit";

// Creating a Redux slice for cart management
let cartSlice = createSlice({

    // Name of this Redux slice
    name: "cart",

    // Initial state is an empty array
    // All cart products will be stored in this array
    initialState: [],

    // Reducers define how the cart state changes
    reducers: {

        // ADD TO CART REDUCER
        addToCart: (state, action) => {

            // find() checks whether the selected product already exists
            // item represents each product in the cart
            // action.payload contains the selected product details
            let existingItem = state.find(
                item => item.name === action.payload.name
            );

            // Checking whether the product already exists in the cart
            if (existingItem)
            {
                // If product already exists, increase its quantity by 1
                existingItem.quantity += 1;
            }
            else {

                // If product does not exist, create a new object
                // Spread operator copies all product details
                // quantity: 1 sets the initial quantity to 1
                let finalObject = {
                    ...action.payload,
                    quantity: 1
                };

                // push() adds the new product to the cart array
                state.push(finalObject);
            }
        },

        // REMOVE FROM CART REDUCER
        removeFromCart: (state, action) => {

            // findIndex() finds the position of the selected product
            let itemindex = state.findIndex(
                (item) => item.name === action.payload.name
            );

            // Checking whether the product exists
            // -1 means the product was not found
            if (itemindex != -1) {

                // splice() removes the selected product from the array
                // 1 means remove one element
                state.splice(itemindex, 1);
            }
        },

        // INCREMENT CART REDUCER
        incrementCart: (state, action) => {

            // find() searches for the selected product
            let item = state.find(
                (item) => item.name === action.payload.name
            );

            // Checking whether the product exists
            if (item) {

                // Increasing product quantity by 1
                item.quantity += 1;
            }
        },

        // DECREMENT CART REDUCER
        decrementCart: (state, action) => {

            // findIndex() finds the selected product position
            let itemindex = state.findIndex(
                (item) => item.name === action.payload.name
            );

            // Checking whether the product exists
            if (itemindex !== -1) {

                // Checking whether quantity is greater than 1
                if (state[itemindex].quantity > 1) {

                    // Decreasing product quantity by 1
                    state[itemindex].quantity -= 1;

                }
                else {

                    // If quantity becomes 1, remove the product
                    // from the cart when decrement is clicked
                    state.splice(itemindex, 1);
                }
            }
        },

        // CLEAR CART REDUCER
        clearCart: (state) => (

            // Returning an empty array clears all cart products
            state = []
        )

    }
});

// Exporting Redux actions
// These actions are imported and used in Cart.jsx, Veg.jsx, etc.
export const {
    addToCart,
    removeFromCart,
    incrementCart,
    decrementCart,
    clearCart
} = cartSlice.actions;

// Exporting the reducer
// This reducer is imported into store.js
export default cartSlice.reducer;