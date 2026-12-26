import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { FiHeart, FiMessageSquare, FiEdit2, FiTrash2 } from "react-icons/fi";
import { API, authConfig, getError, showDate } from "../api";
import { postsSlice } from "../Redux/postsSlice";
import Avatar from "./Avatar";
import Stars from "./Stars";
import Comments from "./Comments";

const PostCard = (props) => {
  const { post } = props;
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();

  // props.openComments is sent from the single post page
  const [showComments, setShowComments] = useState(props.openComments || false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({ bookTitle: post.bookTitle, text: post.text });
  const [error, setError] = useState("");

  const isLiked = post.likes.includes(user._id);
  const isOwner = post.user._id === user._id;

  // optimistic update: change the UI first, then tell the server.
  // if the server fails, toggle again to return to the old state
  const handleLike = () => {
    const data = { postId: post._id, userId: user._id };
    dispatch(postsSlice.actions.toggleLike(data));
    axios.patch(`${API}/posts/${post._id}/like`, {}, authConfig()).catch((err) => {
      dispatch(postsSlice.actions.toggleLike(data));
      setError(getError(err));
    });
  };

  const handleEdit = (e) => {
    e.preventDefault();
    axios
      .put(`${API}/posts/${post._id}`, form, authConfig())
      .then((res) => {
        dispatch(postsSlice.actions.editPost(res.data.data.post));
        setIsEditing(false);
        setError("");
      })
      .catch((err) => setError(getError(err)));
  };

  const handleDelete = () => {
    if (!window.confirm("Delete this post?")) return;
    axios
      .delete(`${API}/posts/${post._id}`, authConfig())
      .then(() => dispatch(postsSlice.actions.removePost(post._id)))
      .catch((err) => setError(getError(err)));
  };

  return (
    <article className="card post">
      {/* the small book cover, its color depends on the kind */}
      <Link to={`/posts/${post._id}`} className={`cover ${post.kind}`}>
        <span dir="auto">{post.bookTitle}</span>
        <small>{post.kind}</small>
      </Link>

      <div className="post-body">
        <div className="post-head">
          <Link to={`/profile/${post.user._id}`} className="author">
            <Avatar user={post.user} />
            <span>
              <b>{post.user.name}</b>
              <small>@{post.user.username} · {showDate(post.createdAt)}</small>
            </span>
          </Link>

          {/* only the owner can see these buttons */}
          {isOwner && (
            <span>
              <button className="icon-btn" aria-label="Edit post" onClick={() => setIsEditing(!isEditing)}>
                <FiEdit2 />
              </button>
              <button className="icon-btn" aria-label="Delete post" onClick={handleDelete}>
                <FiTrash2 />
              </button>
            </span>
          )}
        </div>

        {post.rating > 0 && <Stars value={post.rating} />}

        {isEditing ? (
          <form onSubmit={handleEdit}>
            <input
              type="text"
              aria-label="Edit book title"
              value={form.bookTitle}
              onChange={(e) => setForm({ ...form, bookTitle: e.target.value })}
            />
            <textarea
              rows="3"
              dir="auto"
              aria-label="Edit text"
              value={form.text}
              onChange={(e) => setForm({ ...form, text: e.target.value })}
            />
            <button className="btn" type="submit">Save</button>
          </form>
        ) : (
          <p className={post.kind === "quote" ? "post-text quote-text" : "post-text"} dir="auto">
            {post.text}
          </p>
        )}

        {post.image && (
          <img className="post-image" src={`${API}/uploads/${post.image}`} alt={post.bookTitle} />
        )}

        <div className="tags">
          {post.tags.map((tag, index) => (
            <Link key={index} to={`/search/${encodeURIComponent(tag)}`}>#{tag}</Link>
          ))}
        </div>

        <div className="actions">
          <button className={isLiked ? "liked" : ""} aria-label="Like" onClick={handleLike}>
            <FiHeart /> {post.likes.length}
          </button>
          <button aria-label="Comments" onClick={() => setShowComments(!showComments)}>
            <FiMessageSquare /> {post.commentsCount}
          </button>
        </div>

        {error && <p className="error">{error}</p>}
        {showComments && <Comments postId={post._id} />}
      </div>
    </article>
  );
};

export default PostCard;
