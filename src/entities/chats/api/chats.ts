import { axiosRequest } from "@/shared/utils/axiosRequest";
import { createAsyncThunk } from "@reduxjs/toolkit";


export const getChats=createAsyncThunk("chats/getChats", async()=>{
    const {data}= await axiosRequest.get("/Chat/get-chats")
    return data.data
})

export const DeleteChats=createAsyncThunk('chats/deleteChats',async(id:any,{dispatch})=>
{
    await axiosRequest.delete(`/Chat/delete-chat?chatId=${id}`)
    dispatch(getChats())
}
)

