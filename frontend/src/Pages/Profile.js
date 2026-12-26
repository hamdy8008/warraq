import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { API, authConfig, getError } from "../api";
import { postsSlice } from "../Redux/postsSlice";
import Avatar from "../Components/Avatar";
import EditProfile from "../Components/EditProfile";
import Shelf from "../Components/Shelf";
import PostCard from "../Components/PostCard";

const Profile = () => {
  const { id } = useParams(); // the user id from the url
  const me = useSelector((state) => state.user.user);
  const posts = useSelector((state) => state.posts.list);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  const isOwner = me._id === id;

  // get the user data and the first page of his posts
  useEffect(() => {
    let isActive = true;
    // clear the data of the previous profile
    setProfile(null);
    setPage(1);
    setIsEditing(false);
    setError("");
    dispatch(postsSlice.actions.setPosts([]));

    axios
      .get(`${API}/users/${id}`, authConfig())
      .then((res) => isActive && setProfile(res.data.data.user))
      .catch((err) => isActive && setError(getError(err)));

    axios
      .get(`${API}/posts?user=${id}`, authConfig())
      .then((res) => {
        if (!isActive) return;
        dispatch(postsSlice.actions.setPosts(res.data.data.posts));
        setHasMore(res.data.data.hasMore);
      })
      .catch((err) => isActive && setError(getError(err)));

    return () => {
      isActive = false;
    };
  }, [id, dispatch]);

  const handleLoadMore = () => {
    axios
      .get(`${API}/posts?user=${id}&page=${page + 1}`, authConfig())
      .then((res) => {
        dispatch(postsSlice.actions.addMorePosts(res.data.data.posts));
        setHasMore(res.data.data.hasMore);
        setPage(page + 1);
      })
      .catch((err) => setError(getError(err)));
  };

  // the backend returns the old chat or creates a new one
  const handleMessage = () => {
    axios
      .post(`${API}/chats`, { userId: id }, authConfig())
      .then((res) => navigate(`/chats/${res.data.data.chat._id}`))
      .catch((err) => setError(getError(err)));
  };

  const handleSaved = (newUser) => {
    setProfile(newUser);
    setIsEditing(false);
  };

  if (!profile) return <p className="muted">{error || "Loading..."}</p>;

  return (
    <div className="page">
      <section className="card profile">
        <Avatar user={profile} big={true} />
        <div className="profile-info">
          <h2>{profile.name}</h2>
          <p className="muted">@{profile.username}</p>
          {profile.bio && <p dir="auto">{profile.bio}</p>}
          {profile.favoriteGenre && <p>Favorite genre: {profile.favoriteGenre}</p>}
        </div>
        {/* my profile => edit button, other profiles => message button */}
        {isOwner ? (
          <button className="btn" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? "Cancel" : "Edit profile"}
          </button>
        ) : (
          <button className="btn" onClick={handleMessage}>Message</button>
        )}
        {isEditing && <EditProfile onSaved={handleSaved} />}
        {error && <p className="error">{error}</p>}
      </section>

      <Shelf userId={id} isOwner={isOwner} />

      <h2>Posts</h2>
      {posts.length === 0 && <p className="muted">No posts yet.</p>}
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
      {hasMore && (
        <button className="btn load-more" onClick={handleLoadMore}>Load more</button>
      )}
    </div>
  );
};

export default Profile;
