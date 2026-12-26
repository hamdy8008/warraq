import React, { useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { API, authConfig, getError } from "../api";
import { postsSlice } from "../Redux/postsSlice";
import Stars from "./Stars";

const emptyForm = { kind: "review", bookTitle: "", text: "", rating: 0, tags: "" };

const PostForm = () => {
  const dispatch = useDispatch();
  const [form, setForm] = useState(emptyForm);
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);

  // the placeholder changes with the kind
  const placeholders = {
    review: "What did you think about it?",
    quote: "Write the line you liked",
    question: "What do you want to ask other readers?",
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.kind === "review" && form.rating === 0) {
      setError("Please choose the number of stars");
      return;
    }
    setError("");
    setIsSending(true);

    // FormData is used because we send a file with the text
    const data = new FormData();
    data.append("kind", form.kind);
    data.append("bookTitle", form.bookTitle);
    data.append("text", form.text);
    data.append("rating", form.rating);
    data.append("tags", form.tags);
    if (image) data.append("image", image);

    axios
      .post(`${API}/posts`, data, authConfig())
      .then((res) => {
        // show the new post without refreshing the page
        dispatch(postsSlice.actions.addPost(res.data.data.post));
        setForm(emptyForm);
        setImage(null);
        e.target.reset(); // to empty the file input
      })
      .catch((err) => setError(getError(err)))
      .finally(() => setIsSending(false));
  };

  return (
    <form className="card post-form" onSubmit={handleSubmit}>
      <div className="tabs">
        {["review", "quote", "question"].map((kind) => (
          <button
            type="button"
            key={kind}
            className={form.kind === kind ? "tab active" : "tab"}
            onClick={() => setForm({ ...form, kind: kind })}
          >
            {kind}
          </button>
        ))}
      </div>

      <input
        type="text"
        placeholder="Book title"
        aria-label="Book title"
        value={form.bookTitle}
        onChange={(e) => setForm({ ...form, bookTitle: e.target.value })}
      />
      <textarea
        rows="3"
        dir="auto"
        placeholder={placeholders[form.kind]}
        aria-label="Post text"
        value={form.text}
        onChange={(e) => setForm({ ...form, text: e.target.value })}
      />
      <input
        type="text"
        placeholder="Tags, separated by commas (novel, egypt)"
        aria-label="Tags"
        value={form.tags}
        onChange={(e) => setForm({ ...form, tags: e.target.value })}
      />

      <div className="form-end">
        {/* stars are for reviews only */}
        {form.kind === "review" && (
          <Stars value={form.rating} onChange={(n) => setForm({ ...form, rating: n })} />
        )}
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          aria-label="Image"
          onChange={(e) => setImage(e.target.files[0])}
        />
        <button className="btn" type="submit" disabled={isSending}>
          {isSending ? "Posting..." : "Post"}
        </button>
      </div>
      {error && <p className="error">{error}</p>}
    </form>
  );
};

export default PostForm;
