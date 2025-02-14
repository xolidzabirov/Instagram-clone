import { axiosRequest } from "@/shared/utils/axiosRequest";
import { createAsyncThunk } from "@reduxjs/toolkit";


export const searchUsers = createAsyncThunk<User[], string, { rejectValue: string }>(
  "user/searchUsers",
  async (userName, { rejectWithValue }) => {
    try {
      const response = await axiosRequest.get(`/User/get-users?UserName=${userName}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Something went wrong");
    }
  }
)

export const addSearchHistory = createAsyncThunk<User[], string, { rejectValue: string }>(
  "user/addSearchHistory",
  async (userName, { rejectWithValue,dispatch }) => {
    try {
      const response = await axiosRequest.post(`/User/add-search-history?Text=${userName}`);
      dispatch(getsearchHistory())
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Something went wrong");
    }
  }
);

export const getsearchHistory = createAsyncThunk<User[], string, { rejectValue: string }>(
  "user/getSearchHistory",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosRequest.get(`/User/get-search-histories`);
      return data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Something went wrong");
    }
  }
);

export const deleteHistory = createAsyncThunk<User[], string, { rejectValue: string }>(
  "user/deleteHistory",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      await axiosRequest.delete(`/User/delete-search-history?id=${id}`);
      dispatch(getsearchHistory());
      return [];  
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Something went wrong");
    }
  }
);


export const deleteAllHistory = createAsyncThunk<User[], string, { rejectValue: string }>(
  "user/deleteHistory",
  async (_, { rejectWithValue, dispatch }) => {
    try {
      await axiosRequest.delete(`/User/delete-user-search-histories`);
      dispatch(getsearchHistory());
      return [];  
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Something went wrong");
    }
  }
);

