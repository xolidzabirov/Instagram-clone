import { createSlice } from '@reduxjs/toolkit';

const Slicewithlogin = createSlice({
  name: 'slicewithlogin',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
  },
});

export const { increment } = Slicewithlogin.actions;
export default Slicewithlogin.reducer;