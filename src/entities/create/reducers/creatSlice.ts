import { createSlice } from "@reduxjs/toolkit";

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

export default creatSlice.reducer
export const { setCreateModal, setDropModal } = creatSlice.actions;