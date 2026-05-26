import { createSlice } from "@reduxjs/toolkit";
import { addJob, fetchJobs } from "../apiCalls/JobPost";

let initialState = {
  jobs: null,
  singleJob: null,
  loading: false,
  error: null,
  responseCode: null,
};
let JobPostSlice = createSlice({
  name: "jobPost",
  initialState,
  reducers: {
    fetchSingleJob: (state, action) => {
      let findSingleJob = state.jobs.find((job) => job.id === action.payload);
      if (findSingleJob !== undefined) {
        state.singleJob = findSingleJob;
      }
    },
    responseCodeChange: (state) => {
      state.responseCode = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addJob.pending, (state) => {
        state.loading = true;
      })
      .addCase(addJob.fulfilled, (state, action) => {
        state.responseCode = action.payload;
      })
      .addCase(addJob.rejected, (state, action) => {
        state.error = action.error.message;
      })
      .addCase(fetchJobs.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.jobs = action.payload;
        state.loading = false;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export let { findSingleJob, responseCodeChange } = JobPostSlice.actions;
export default JobPostSlice.reducer;
