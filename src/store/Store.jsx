import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./../slice/UserSlice";
import JobPostSlice from "../slice/JobPostSlice";

let store = configureStore({
  reducer: {
    user: userSlice,
    jobs: JobPostSlice,
  },
});
export default store;
