import { createSlice } from "@reduxjs/toolkit";

let initialState = {
  searchItem: "",
};
let jobFilterSlice = createSlice({
  name: "jobFilter",
  initialState,
  reducers: {
    setSearchItem: (state, action) => {
      state.searchItem = action.payload;
    },
  },
});
export let { setSearchItem } = jobFilterSlice.actions;
export default jobFilterSlice.reducer;
