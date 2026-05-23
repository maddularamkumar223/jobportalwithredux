import { createSlice } from "@reduxjs/toolkit";
import { addUser, fetchUsers } from "../apiCalls/UserApi";

let initialState = {
  loading: false,
  users: [],
  singleUser: null,
  addResponse: null,
  error: "",
};
let userSlice = createSlice({
  name: "users",
  initialState,
  reducers: [],
  extraReducers: (builder) => {
    builder
      // ! Add User
      .addCase(addUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.addResponse = action.payload;
        state.loading = false;
      })
      .addCase(addUser.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      })
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
        state.loading = false;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      });
  },
});
export default userSlice.reducer;
