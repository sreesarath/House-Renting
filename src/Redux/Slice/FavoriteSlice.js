import { createSlice } from "@reduxjs/toolkit";

const favoriteSlicse=createSlice({
    name:"favorites",
    initialState:{
        items:[]
    },
    reducers:{
       toggleFavorite: (state, action) => {
  const exists = state.items.find(
    (item) => item.id === action.payload.id
  );

  if (exists) {
    state.items = state.items.filter(
      (item) => item.id !== action.payload.id
    );
  } else {
    state.items.push(action.payload);
  }
},
        removeFavorite:(state,action)=>{
            state.items=state.items.filter(
                (val)=>val.id !==action.payload
            )
        }
    }
});
export const {toggleFavorite,removeFavorite}=favoriteSlicse.actions
export default favoriteSlicse.reducer;