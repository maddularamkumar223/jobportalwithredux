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
  reducers: {
    login: (state, action) => {
      let filterSingleUser = state.users.find(
        (value) =>
          value.email === action.payload.email &&
          value.password === action.payload.password,
      );
      if (filterSingleUser === undefined) {
        state.loading = true;
        alert("User Not Found");
      } else {
        state.singleUser = filterSingleUser;
      }
    },
    logout: (state) => {
      state.singleUser = null;
    },
  },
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

export let { login, logout } = userSlice.actions;
export default userSlice.reducer;
