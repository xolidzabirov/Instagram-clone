import { createSlice } from "@reduxjs/toolkit";
import { getChatByid } from "../api/chats-by-id";

export const chatByIdSlice= createSlice ({
    name:  "chatById",
    initialState:{
        data:[],
        loading:false,

    },
    reducers:{

    },
    extraReducers:(builder)=>{
        builder.addCase(getChatByid.pending, (state)=>{
            state.loading=true
        })
        builder.addCase(getChatByid.fulfilled, (state,action)=>{
            state.data=action.payload
            state.loading=false
        })
        builder.addCase(getChatByid.rejected, (state)=>{
            state.loading=false
        })
    }

})

export default chatByIdSlice.reducer