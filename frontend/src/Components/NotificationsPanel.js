import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { FiBell } from "react-icons/fi";
import { API, authConfig, showDate } from "../api";
import { notificationsSlice } from "../Redux/notificationsSlice";

const NotificationsPanel = () => {
  const { list, unread } = useSelector((state) => state.notifications);
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);

  // real time simulation: ask the server for new notifications every 10 seconds
  useEffect(() => {
    const getNotifications = () => {
      axios
        .get(`${API}/notifications`, authConfig())
        .then((res) => dispatch(notificationsSlice.actions.setNotifications(res.data.data)))
        .catch((err) => console.log(err));
    };

    getNotifications(); // first time
    const timer = setInterval(getNotifications, 10000);

    // cleanup: stop the timer when the component is removed
    return () => clearInterval(timer);
  }, [dispatch]);

  const handleRead = (id) => {
    setIsOpen(false);
    dispatch(notificationsSlice.actions.readOne(id));
    axios
      .patch(`${API}/notifications/${id}/read`, {}, authConfig())
      .catch((err) => console.log(err));
  };

  const handleReadAll = () => {
    dispatch(notificationsSlice.actions.readAll());
    axios
      .patch(`${API}/notifications/read-all`, {}, authConfig())
      .catch((err) => console.log(err));
  };

  // the sentence depends on the kind of the notification
  const getSentence = (item) => {
    if (item.kind === "message") return "sent you a message";
    const book = item.post ? item.post.bookTitle : "a book";
    if (item.kind === "like") return `liked your post about ${book}`;
    return `commented on your post about ${book}`;
  };

  const getLink = (item) => {
    return item.kind === "message" ? `/chats/${item.chat}` : `/posts/${item.post && item.post._id}`;
  };

  return (
    <div className="notifications">
      <button className="bell" aria-label="Notifications" onClick={() => setIsOpen(!isOpen)}>
        <FiBell />
        {unread > 0 && <span className="badge">{unread}</span>}
      </button>

      {isOpen && (
        <div className="panel">
          <div className="panel-head">
            <h3>Notifications</h3>
            {unread > 0 && (
              <button className="text-btn" onClick={handleReadAll}>
                Mark all as read
              </button>
            )}
          </div>
          {list.length === 0 && <p className="muted">No notifications yet.</p>}
          {list.map((item) => (
            <Link
              key={item._id}
              to={getLink(item)}
              className={item.isRead ? "notification" : "notification unread"}
              onClick={() => handleRead(item._id)}
            >
              <span>
                <b>{item.from ? item.from.name : "Someone"}</b> {getSentence(item)}
              </span>
              <small>{showDate(item.createdAt)}</small>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPanel;
