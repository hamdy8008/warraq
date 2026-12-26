import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiX } from "react-icons/fi";
import { API, authConfig, getError } from "../api";

const groups = [
  { status: "reading", title: "Reading now" },
  { status: "want", title: "Want to read" },
  { status: "finished", title: "Finished" },
];

// props.userId = the owner of the shelf
// props.isOwner = true if this is my shelf, so I can edit it
const Shelf = (props) => {
  const { userId, isOwner } = props;
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", status: "want" });
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API}/shelf/${userId}`, authConfig())
      .then((res) => setBooks(res.data.data.books))
      .catch((err) => setError(getError(err)));
  }, [userId]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (form.title.trim() === "") {
      setError("Please write the book title");
      return;
    }
    axios
      .post(`${API}/shelf`, form, authConfig())
      .then((res) => {
        setBooks([res.data.data.book, ...books]);
        setForm({ title: "", author: "", status: "want" });
        setError("");
      })
      .catch((err) => setError(getError(err)));
  };

  // move the book to another group
  const handleMove = (id, status) => {
    axios
      .patch(`${API}/shelf/${id}`, { status: status }, authConfig())
      .then((res) => {
        setBooks(books.map((book) => (book._id === id ? res.data.data.book : book)));
      })
      .catch((err) => setError(getError(err)));
  };

  const handleDelete = (id) => {
    axios
      .delete(`${API}/shelf/${id}`, authConfig())
      .then(() => setBooks(books.filter((book) => book._id !== id)))
      .catch((err) => setError(getError(err)));
  };

  return (
    <section className="card shelf">
      <h2>Shelf</h2>

      {isOwner && (
        <form className="inline-form" onSubmit={handleAdd}>
          <input
            type="text"
            placeholder="Book title"
            aria-label="Shelf book title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            type="text"
            placeholder="Author"
            aria-label="Author"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
          />
          <button className="btn" type="submit">Add</button>
        </form>
      )}
      {error && <p className="error">{error}</p>}

      <div className="shelf-groups">
        {groups.map((group) => {
          // take only the books of this group
          const groupBooks = books.filter((book) => book.status === group.status);
          return (
            <div key={group.status}>
              <h3>{group.title} ({groupBooks.length})</h3>
              {groupBooks.length === 0 && <p className="muted">No books here.</p>}
              {groupBooks.map((book) => (
                <div className="shelf-book" key={book._id}>
                  <b dir="auto">{book.title}</b>
                  <small>{book.author}</small>
                  {isOwner && (
                    <span className="shelf-tools">
                      <select
                        aria-label={`Move ${book.title}`}
                        value={book.status}
                        onChange={(e) => handleMove(book._id, e.target.value)}
                      >
                        {groups.map((g) => (
                          <option key={g.status} value={g.status}>{g.title}</option>
                        ))}
                      </select>
                      <button
                        className="icon-btn"
                        aria-label={`Remove ${book.title}`}
                        onClick={() => handleDelete(book._id)}
                      >
                        <FiX />
                      </button>
                    </span>
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Shelf;
