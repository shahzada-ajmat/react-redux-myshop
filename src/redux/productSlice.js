import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk("product", async () => {

    // 1. Added '/products' so the API gives you data, not a webpage
    const resp = await fetch("https://dummyjson.com/products");

    
    // 2. Changed 'Response' to 'resp' so it uses your variable above
    const jsonResp = await resp.json();

    return jsonResp.products;
});


const initialState = {
    items: [],
    status: undefined,
    error: null,
}


const productsSlice = createSlice({
    name: "productsSlice",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.status = "succeeded";
            // 3. Changed 'action.items' to 'action.payload' 
            // This is how Redux delivers the data from the Thunk above
            state.items = action.payload;
        })
    }
})

export default productsSlice.reducer;