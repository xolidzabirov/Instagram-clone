'use client'
import { axiosRequest } from "@/shared/utils/axiosRequest";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getChatByid=createAsyncThunk("chatById/getChatByid", async(id)=>{
   try {
       const {data}=await axiosRequest.get(`Chat/get-chat-by-id?chatId=${id}`)
       return data.data
    
   } catch (error) {
    console.log(error);
    
   }

})