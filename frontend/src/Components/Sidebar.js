import React from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiHome, FiUser, FiMessageCircle, FiMoon, FiSun, FiLogOut } from "react-icons/fi";
import { userSlice } from "../Redux/userSlice";
import { themeSlice } from "../Redux/themeSlice";
import { postsSlice } from "../Redux/postsSlice";
import { notificationsSlice } from "../Redux/notificationsSlice";

const Sidebar = () => {
  const user = useSelector((state) => state.user.user);
  const mode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  const handleLogout = () => {
    // clear the data so the next user doesn't see it
    dispatch(postsSlice.actions.setPosts([]));
    dispatch(notificationsSlice.actions.setNotifications({ notifications: [], unread: 0 }));
    dispatch(userSlice.actions.logout());
  };

  // NavLink adds the class "active" to the open page
  return (
    <aside className="sidebar">
      <h1 className="logo">Warraq</h1>
      <nav>
        <NavLink to="/" aria-label="Home">
          <FiHome /> <span>Home</span>
        </NavLink>
        <NavLink to={`/profile/${user._id}`} aria-label="My shelf">
          <FiUser /> <span>My shelf</span>
        </NavLink>
        <NavLink to="/chats" aria-label="Chats">
          <FiMessageCircle /> <span>Chats</span>
        </NavLink>
        <button
          aria-label={mode === "light" ? "Dark mode" : "Light mode"}
          onClick={() => dispatch(themeSlice.actions.toggleTheme())}
        >
          {mode === "light" ? <FiMoon /> : <FiSun />}
          <span>{mode === "light" ? "Dark mode" : "Light mode"}</span>
        </button>
        <button aria-label="Logout" onClick={handleLogout}>
          <FiLogOut /> <span>Logout</span>
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
