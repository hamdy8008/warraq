import { createSlice } from "@reduxjs/toolkit";

const postsState = {
  list: [], // the posts of the page that is open now
};

export const postsSlice = createSlice({
  name: "posts",
  initialState: postsState,
  reducers: {
    // replace all posts
    setPosts: (state, action) => {
      state.list = action.payload;
    },
    // "Load more" button: add the new page after the old posts
    addMorePosts: (state, action) => {
      // skip any post that is already in the list
      const newPosts = action.payload.filter(
        (post) => !state.list.find((old) => old._id === post._id)
      );
      state.list = [...state.list, ...newPosts];
    },
    // new post goes to the top
    addPost: (state, action) => {
      state.list = [action.payload, ...state.list];
    },
    editPost: (state, action) => {
      state.list = state.list.map((post) =>
        post._id === action.payload._id ? action.payload : post
      );
    },
    removePost: (state, action) => {
      state.list = state.list.filter((post) => post._id !== action.payload);
    },
    // like or unlike: if my id is in the array remove it, else add it
    toggleLike: (state, action) => {
      const { postId, userId } = action.payload;
      const post = state.list.find((post) => post._id === postId);
      if (!post) return;
      if (post.likes.includes(userId)) {
        post.likes = post.likes.filter((id) => id !== userId);
      } else {
        post.likes.push(userId);
      }
    },
    increaseComments: (state, action) => {
      const post = state.list.find((post) => post._id === action.payload);
      if (post) post.commentsCount++;
    },
  },
});
