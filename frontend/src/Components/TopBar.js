import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiSearch } from "react-icons/fi";
import Avatar from "./Avatar";
import NotificationsPanel from "./NotificationsPanel";

const TopBar = () => {
  const user = useSelector((state) => state.user.user);
  const navigate = useNavigate(); // a function that opens another page
  const [text, setText] = useState("");

  const handleSearch = (e) => {
    e.preventDefault(); // stop the page from refreshing
    if (text.trim() !== "") {
      // encodeURIComponent protects the link from characters like / and ?
      navigate(`/search/${encodeURIComponent(text.trim())}`);
    }
  };

  return (
    <header className="topbar">
      <form className="search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search readers, books or tags"
          aria-label="Search"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" aria-label="Search">
          <FiSearch />
        </button>
      </form>

      <NotificationsPanel />
      <Link to={`/profile/${user._id}`} aria-label="My profile">
        <Avatar user={user} />
      </Link>
    </header>
  );
};

export default TopBar;
