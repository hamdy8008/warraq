import { createSlice } from "@reduxjs/toolkit";

// localStorage saves strings only, so JSON.parse returns it to an object
const savedUser = localStorage.getItem("user");

const userState = {
  token: localStorage.getItem("token"), // null if the user is not logged in
  user: savedUser ? JSON.parse(savedUser) : null,
};

export const userSlice = createSlice({
  name: "user",
  initialState: userState,
  reducers: {
    // after login or register
    login: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    // after editing the profile
    updateUser: (state, action) => {
      state.user = action.payload;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    // remove the token from redux and localStorage
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});
