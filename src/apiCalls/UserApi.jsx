import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseUrl } from "../utilities";

export let addUser = createAsyncThunk("users/addUser", async (data) => {
  let response = await fetch(`${baseUrl}/users`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  let value = response.status;
  return value;
});

export let fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  let response = await fetch(`${baseUrl}/users`);
  let responseData = await response.json();
  return responseData;
});
