import { createSlice } from "@reduxjs/toolkit";
import {
  addNotifications,
  fetchNotifications,
} from "../apiCalls/Notifications";

let initialState = {
  notifications: null,
  loading: false,
  error: null,
};
let notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addNotifications.fulfilled, (state, action) => {
        state.notifications?.unshift(action.payload);
      })
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.notifications = action.payload;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});
export default notificationSlice.reducer;
