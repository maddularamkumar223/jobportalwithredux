import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./../slice/UserSlice";

let store = configureStore({
  reducer: {
    user: userSlice,
  },
});
export default store;
