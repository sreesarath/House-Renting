import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AddHouseApi, DeleteHouseApi, getAllHouse, getSingleHouse, UpdateHouseApi } from "../../Servieses/AllApis";


export const fetchHouse = createAsyncThunk(
    "House/fetchHouse",
    async () => {
        const res = await getAllHouse()
        return res.data;
    }
);
export const addhouse = createAsyncThunk(
    "House/addhouse",
    async (houseData) => {
        const res = await AddHouseApi(houseData)
        return res.data
    }
)
export const updateHouse = createAsyncThunk(
    "House/updateHouse",
    async ({ id, formdata }) => {
        const res = await UpdateHouseApi(id, formdata)
        return res.data
    }
)
export const fetchSingleHouse = createAsyncThunk(
    "House/fetchSingleHouse",
    async (id) => {
        const res = await getSingleHouse(id);
        return res.data;
    }
);
export const deleteHouse = createAsyncThunk(
  "House/deleteHouse",
  async(id)=> {
    await DeleteHouseApi(id)
    return id
  }
)
const houseSlice = createSlice({
    name: "House",
    initialState: {
        House: [],
        singleHouse: null,
        loading: false,
        error: null,
        search:""
    },
    reducers: {
          setSearch:(state,action)=>{
            state.search=action.payload
          }
    
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchHouse.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchHouse.fulfilled, (state, action) => {
                state.loading = false;
                state.House = action.payload;
            })
            .addCase(fetchHouse.rejected, (state) => {
                state.loading = false;
                state.error = "Failed to fetch houses";
            })
            .addCase(addhouse.fulfilled, (state, action) => {
                state.House.push(action.payload)
            })
            .addCase(updateHouse.fulfilled, (state, action) => {
                const index = state.House.findIndex((val) =>
                    val.id === action.payload.id
                )
                if (index !== -1) {
                    state.House[index] = action.payload

                }
            })
            .addCase(fetchSingleHouse.fulfilled, (state, action) => {
                state.singleHouse = action.payload;
            })
            .addCase(deleteHouse.fulfilled,(state,action)=>{
                state.House=state.House.filter(
                    (val)=>val.id!==action.payload
                )
            })
    }
})
export const {setSearch}=houseSlice.actions
export default houseSlice.reducer
