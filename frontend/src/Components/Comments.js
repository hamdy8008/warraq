import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { API, authConfig, getError } from "../api";
import { postsSlice } from "../Redux/postsSlice";

const Comments = (props) => {
  const { postId } = props;
  const dispatch = useDispatch();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  // get the comments when the user opens them
  useEffect(() => {
    axios
      .get(`${API}/posts/${postId}/comments`, authConfig())
      .then((res) => setComments(res.data.data.comments))
      .catch((err) => setError(getError(err)));
  }, [postId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(`${API}/posts/${postId}/comments`, { text: text }, authConfig())
      .then((res) => {
        setComments([...comments, res.data.data.comment]);
        // increase the number in the post card
        dispatch(postsSlice.actions.increaseComments(postId));
        setText("");
        setError("");
      })
      .catch((err) => setError(getError(err)));
  };

  return (
    <div className="comments">
      {comments.map((comment) => (
        <p key={comment._id} dir="auto">
          <Link to={`/profile/${comment.user._id}`}>
            <b>{comment.user.name}</b>
          </Link>{" "}
          {comment.text}
        </p>
      ))}
      <form className="inline-form" onSubmit={handleSubmit}>
        <input
          type="text"
          dir="auto"
          placeholder="Write a comment"
          aria-label="Write a comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn" type="submit">Send</button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default Comments;
