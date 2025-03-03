import { axiosRequest } from "@/shared/utils/axiosRequest";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const ADD_POST_REQUEST = 'ADD_POST_REQUEST';
export const ADD_POST_SUCCESS = 'ADD_POST_SUCCESS';
export const ADD_POST_FAILURE = 'ADD_POST_FAILURE';

// Action Creators
export const addPostRequest = () => ({
  type: ADD_POST_REQUEST,
});

export const addPostSuccess = (data) => ({
  type: ADD_POST_SUCCESS,
  payload: data,
});

export const addPostFailure = (error) => ({
  type: ADD_POST_FAILURE,
  payload: error,
});

export const createPost = createAsyncThunk(
  "posts/createPost",
  async (postData, { rejectWithValue }) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });
      if (!response.ok) throw new Error("Failed to create post");
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const creatSlice = createSlice({
  name: "create",
  initialState: {
    dropModal: false,
    createModal: false
  },
  reducers: {
    setDropModal: (state, action) => {
      state.dropModal = action.payload
    },
    setCreateModal: (state, action) => {
      state.createModal = action.payload
    }
  }
})

export default creatSlice.reducer
export const { setCreateModal, setDropModal } = creatSlice.actions;