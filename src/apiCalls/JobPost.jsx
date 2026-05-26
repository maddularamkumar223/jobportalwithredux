import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseUrl } from "../utilities";

export let addJob = createAsyncThunk("jobPost/addJobPost", async (data) => {
  let response = await fetch(`${baseUrl}/jobPosts`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return response.status;
});

export let fetchJobs = createAsyncThunk("jobPosts/fetchJobs", async () => {
  let response = await fetch(`${baseUrl}/jobPosts`);
  let responseData = await response.json();
  return responseData;
});
