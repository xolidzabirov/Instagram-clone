import { axiosRequest } from "@/shared/utils/axiosRequest";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const creatSlice = createSlice({
  name:"create",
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

export const addPost = createAsyncThunk(
  'posts/addPost',
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await axiosRequest.post('/Post/add-post', formData);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
)


export default creatSlice.reducer
export const { setCreateModal, setDropModal } = creatSlice.actions;