import { configureStore } from "@reduxjs/toolkit";
import { userSlice } from "./userSlice";
import { postsSlice } from "./postsSlice";
import { notificationsSlice } from "./notificationsSlice";
import { themeSlice } from "./themeSlice";

// the store collects all the slices
export const store = configureStore({
  reducer: {
    user: userSlice.reducer,
    posts: postsSlice.reducer,
    notifications: notificationsSlice.reducer,
    theme: themeSlice.reducer,
  },
});
