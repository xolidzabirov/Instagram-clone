import { createSlice } from "@reduxjs/toolkit";
import { getChats } from "../api/chats";

export const chatsSlice=createSlice({
    name:"chats",
    initialState:{
        data:[],
        loading:false
    },
    reducers:{

    },
    extraReducers:(builder)=>{
        builder.addCase(getChats.pending, (state)=>{
            state.loading=true
        })
        builder.addCase(getChats.fulfilled, (state, action)=>{
            state.data=action.payload
            state.loading=false
        })
        builder.addCase(getChats.rejected, (state)=>{
            state.loading=false
        })
    }
})
export default chatsSlice.reducer