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

export let editUser = createAsyncThunk(
  "users/editUser",
  async ({ id, data }) => {
    let response = await fetch(`${baseUrl}/users/${id}`, {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(data),
    });
    let value = await response.json();
    return value;
  },
);

export let deleteUser = createAsyncThunk("user/deleteUser", async (id) => {
  let response = await fetch(`${baseUrl}/users/${id}`, {
    method: "DELETE",
  });
  let data = await response.json();
  return data;
});
