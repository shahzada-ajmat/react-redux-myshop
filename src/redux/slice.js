import { createSlice } from "@reduxjs/toolkit";

const addToCart = createSlice({
    name: "cart",
    initialState: {
        items: localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : []
    },
    reducers: {
        addItem: (state, action) => {
            state.items.push(action.payload);
            localStorage.setItem('cart', JSON.stringify(state.items));
        },
        removeItem: (state, action) => {
            // FIX 1: Access item.id and compare to action.payload.id
            const cartData = state.items.filter(item => item.id !== action.payload.id);
            state.items = cartData;
            // FIX 2: Fixed typo "cartDat" to "cartData"
            localStorage.setItem('cart', JSON.stringify(cartData));
        },
        clearAllItem: (state) => {
           
            state.items = [];
            localStorage.clear();
            
        }
    }
});

export const { addItem, removeItem, clearAllItem } = addToCart.actions;
export default addToCart.reducer;