import { configureStore } from "@reduxjs/toolkit";
import houseReducer from './Slice/HouseSlice'
import favoriteReducer from './Slice/FavoriteSlice'
import authReducer from './Slice/AuthSlice'


export const store=configureStore({
    reducer:{
        House:houseReducer,
        favorites:favoriteReducer,
        auth:authReducer
        
    }
})
