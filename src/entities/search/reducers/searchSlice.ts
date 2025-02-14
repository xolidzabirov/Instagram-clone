import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {getsearchHistory, searchUsers } from "../api/search";
import { addSearchHistory } from "../api/search";

interface SearchState {
  data: User | null;
  searchResults: User[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  historygetResult:User[]
  historyResults:User[];
  loading: boolean,
}

const initialState: SearchState = {
  data: null,
  searchResults: [],
  historyResults:[],
  historygetResult:[],
  status: "idle",
  error: null,
  loading: false,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchUsers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(searchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.status = "succeeded";
        state.searchResults = action.payload;
      })
      .addCase(searchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
      builder 
      .addCase(addSearchHistory.pending,(state)=>
      {
        state.status="loading";
        state.error=null
      })
      .addCase(addSearchHistory.fulfilled,(state,action:PayloadAction<User[]>)=>
      {
        state.status="failed";
        state.historyResults=action.payload
      })

      .addCase(addSearchHistory.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
      
      builder
      .addCase(getsearchHistory.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getsearchHistory.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.status = "succeeded";
        state.historygetResult = action.payload;
      })
      .addCase(getsearchHistory.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export default searchSlice.reducer;