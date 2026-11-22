import { configureStore } from "@reduxjs/toolkit";
import favouriteReducer from "./slices/favouriteSlice";
import filterReducer from "./slices/filterSlice"

const store = configureStore({
    reducer :{
        favouriteSection : favouriteReducer,
        filter : filterReducer
    }
});

export default store;