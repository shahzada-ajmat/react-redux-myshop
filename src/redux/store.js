import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slice"; // This is the reducer you actually built
import productsReducer from "./productSlice"; // This is the reducer you actually built

export const store = configureStore({
  reducer: { 
    cart: cartReducer,
    products:productsReducer
  },
});
