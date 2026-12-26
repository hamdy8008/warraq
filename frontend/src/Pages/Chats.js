import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import { API, authConfig, getError, showDate } from "../api";
import Avatar from "../Components/Avatar";

const Chats = () => {
  const { id } = useParams(); // undefined if no chat is open
  const me = useSelector((state) => state.user.user);
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  // get the conversations, and get them again when a new message is added
  useEffect(() => {
    axios
      .get(`${API}/chats`, authConfig())
      .then((res) => setChats(res.data.data.chats))
      .catch((err) => setError(getError(err)));
  }, [id, messages.length]);

  // get the messages of the open chat every 3 seconds
  useEffect(() => {
    setMessages([]);
    setError("");
    if (!id) return;

    let isActive = true;
    const getMessages = () => {
      axios
        .get(`${API}/chats/${id}/messages`, authConfig())
        .then((res) => isActive && setMessages(res.data.data.messages))
        .catch((err) => isActive && setError(getError(err)));
    };

    getMessages();
    const timer = setInterval(getMessages, 3000);

    return () => {
      isActive = false;
      clearInterval(timer);
    };
  }, [id]);

  const handleSend = (e) => {
    e.preventDefault();
    axios
      .post(`${API}/chats/${id}/messages`, { text: text }, authConfig())
      .then((res) => {
        const newMessage = res.data.data.message;
        // the timer may have added it already, so check first
        setMessages((old) =>
          old.find((message) => message._id === newMessage._id) ? old : [...old, newMessage]
        );
        setText("");
        setError("");
      })
      .catch((err) => setError(getError(err)));
  };

  // the chat has 2 members, return the one that is not me
  const getOther = (chat) => chat.members.find((member) => member._id !== me._id);

  return (
    <div className={id ? "chats card open" : "chats card"}>
      <div className="chat-list">
        <h2>Chats</h2>
        {chats.length === 0 && (
          <p className="muted">No chats yet. Open a reader's profile and press Message.</p>
        )}
        {chats.map((chat) => (
          <NavLink key={chat._id} to={`/chats/${chat._id}`} className="author">
            <Avatar user={getOther(chat)} />
            <span>
              <b>{getOther(chat).name}</b>
              <small dir="auto">{chat.lastMessage}</small>
            </span>
          </NavLink>
        ))}
      </div>

      <div className="chat-box">
        {id ? (
          <>
            <NavLink to="/chats" end className="back">Back to chats</NavLink>
            <div className="messages">
              {messages.map((message) => (
                // my messages are on the right, the other user's on the left
                <div
                  key={message._id}
                  className={message.sender === me._id ? "bubble mine" : "bubble"}
                >
                  <span dir="auto">{message.text}</span>
                  <small>{showDate(message.createdAt)}</small>
                </div>
              ))}
            </div>
            {error && <p className="error">{error}</p>}
            <form className="inline-form" onSubmit={handleSend}>
              <input
                type="text"
                dir="auto"
                placeholder="Write a message"
                aria-label="Write a message"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <button className="btn" type="submit">Send</button>
            </form>
          </>
        ) : (
          <p className="muted">Choose a chat to read it.</p>
        )}
      </div>
    </div>
  );
};

export default Chats;
