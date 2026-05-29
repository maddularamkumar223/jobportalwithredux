import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseUrl } from "./../utilities";

export let addNotifications = createAsyncThunk(
  "notifications/addNotifications",
  async (data) => {
    let response = await fetch(`${baseUrl}/notifications`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(data),
    });
    let responseData = await response.json();
    return responseData;
  },
);

export let fetchNotifications = createAsyncThunk(
  "notifications/fetchNotifications",
  async () => {
    let response = await fetch(`${baseUrl}/notifications`);
    let responseData = await response.json();
    return responseData;
  },
);
