import { createSlice } from "@reduxjs/toolkit";

const notificationsState = {
  list: [],
  unread: 0, // the number on the bell
};

export const notificationsSlice = createSlice({
  name: "notifications",
  initialState: notificationsState,
  reducers: {
    setNotifications: (state, action) => {
      state.list = action.payload.notifications;
      state.unread = action.payload.unread;
    },
    readOne: (state, action) => {
      const item = state.list.find((item) => item._id === action.payload);
      if (item && !item.isRead) {
        item.isRead = true;
        state.unread--;
      }
    },
    readAll: (state) => {
      state.list = state.list.map((item) => ({ ...item, isRead: true }));
      state.unread = 0;
    },
  },
});
