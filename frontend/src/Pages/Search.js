import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { API, authConfig, getError } from "../api";
import { postsSlice } from "../Redux/postsSlice";
import Avatar from "../Components/Avatar";
import PostCard from "../Components/PostCard";

const Search = () => {
  const { word } = useParams(); // from the url: /search/:word
  const posts = useSelector((state) => state.posts.list);
  const dispatch = useDispatch();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;
    setIsLoading(true);
    setError("");
    setUsers([]);
    dispatch(postsSlice.actions.setPosts([]));

    axios
      .get(`${API}/search?q=${encodeURIComponent(word)}`, authConfig())
      .then((res) => {
        if (!isActive) return;
        setUsers(res.data.data.users);
        dispatch(postsSlice.actions.setPosts(res.data.data.posts));
        setIsLoading(false);
      })
      .catch((err) => {
        if (!isActive) return;
        setError(getError(err));
        setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [word, dispatch]);

  return (
    <div className="page">
      <h2>Results for "{word}"</h2>
      {isLoading && <p className="muted">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!isLoading && !error && (
        <>
          <h3>Readers ({users.length})</h3>
          {users.map((user) => (
            <Link key={user._id} to={`/profile/${user._id}`} className="card author">
              <Avatar user={user} />
              <span>
                <b>{user.name}</b>
                <small>@{user.username}</small>
              </span>
            </Link>
          ))}
          <h3>Posts ({posts.length})</h3>
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </>
      )}
    </div>
  );
};

export default Search;
