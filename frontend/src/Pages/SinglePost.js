import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { API, authConfig, getError } from "../api";
import { postsSlice } from "../Redux/postsSlice";
import PostCard from "../Components/PostCard";

const SinglePost = () => {
  const { id } = useParams();
  const posts = useSelector((state) => state.posts.list);
  const dispatch = useDispatch();
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    let isActive = true;
    setMessage("Loading...");
    dispatch(postsSlice.actions.setPosts([]));
    axios
      .get(`${API}/posts/${id}`, authConfig())
      .then((res) => {
        if (!isActive) return;
        // put it in the same list, so like and edit work with the same reducers
        dispatch(postsSlice.actions.setPosts([res.data.data.post]));
        // this message appears only if the post is deleted later
        setMessage("This post was deleted.");
      })
      .catch((err) => isActive && setMessage(getError(err)));

    return () => {
      isActive = false;
    };
  }, [id, dispatch]);

  const post = posts.find((post) => post._id === id);

  return (
    <div className="page">
      {post ? <PostCard key={post._id} post={post} openComments={true} /> : <p className="muted">{message}</p>}
    </div>
  );
};

export default SinglePost;
