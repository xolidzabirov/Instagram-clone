import { axiosRequest } from "@/shared/utils/axiosRequest";
import { createAsyncThunk } from "@reduxjs/toolkit";


export const getChats=createAsyncThunk("chats/getChats", async()=>{
    const {data}= await axiosRequest.get("/Chat/get-chats")
    return data.data
})


