import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./../slice/UserSlice";
import JobPostSlice from "../slice/JobPostSlice";
import JobFilterSlice from "../slice/JobFilterSlice";
import NotificationSlice from "../slice/NotificationSlice";

let store = configureStore({
  reducer: {
    user: userSlice,
    jobs: JobPostSlice,
    jobFilter: JobFilterSlice,
    notification: NotificationSlice,
  },
});
export default store;
