import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { API, authConfig, getError } from "../api";
import { postsSlice } from "../Redux/postsSlice";
import PostForm from "../Components/PostForm";
import PostCard from "../Components/PostCard";

const filters = [
  { kind: "", title: "All" },
  { kind: "review", title: "Reviews" },
  { kind: "quote", title: "Quotes" },
  { kind: "question", title: "Questions" },
];

const Home = () => {
  const posts = useSelector((state) => state.posts.list);
  const dispatch = useDispatch();
  const [kind, setKind] = useState(""); // empty = all kinds
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // runs the first time, and every time the kind or the page changes
  useEffect(() => {
    let isActive = true; // becomes false if the user left before the response
    setIsLoading(true);
    if (page === 1) dispatch(postsSlice.actions.setPosts([]));

    axios
      .get(`${API}/posts?page=${page}&kind=${kind}`, authConfig())
      .then((res) => {
        if (!isActive) return;
        const { posts, hasMore } = res.data.data;
        // page 1 replaces the list, other pages are added to it
        if (page === 1) {
          dispatch(postsSlice.actions.setPosts(posts));
        } else {
          dispatch(postsSlice.actions.addMorePosts(posts));
        }
        setHasMore(hasMore);
        setIsLoading(false);
        setError("");
      })
      .catch((err) => {
        if (!isActive) return;
        setError(getError(err));
        setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [kind, page, dispatch]);

  const handleFilter = (newKind) => {
    setKind(newKind);
    setPage(1); // start again from the first page
  };

  return (
    <div className="page">
      <PostForm />

      <div className="tabs filters">
        {filters.map((filter) => (
          <button
            key={filter.title}
            className={kind === filter.kind ? "tab active" : "tab"}
            onClick={() => handleFilter(filter.kind)}
          >
            {filter.title}
          </button>
        ))}
      </div>

      {error && <p className="error">{error}</p>}
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}

      {isLoading && <p className="muted">Loading...</p>}
      {!isLoading && !error && posts.length === 0 && (
        <p className="muted">No posts here yet. Write the first one.</p>
      )}
      {!isLoading && hasMore && (
        <button className="btn load-more" onClick={() => setPage(page + 1)}>
          Load more
        </button>
      )}
    </div>
  );
};

export default Home;
