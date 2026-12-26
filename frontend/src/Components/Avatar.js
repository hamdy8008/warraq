import React from "react";
import { API } from "../api";

// show the user's photo, or the first letter of his name if there is no photo
const Avatar = (props) => {
  const { user, big } = props;
  const className = big ? "avatar big" : "avatar";

  if (user.avatar) {
    return <img className={className} src={`${API}/uploads/${user.avatar}`} alt={user.name} />;
  }
  return <span className={className}>{user.name[0].toUpperCase()}</span>;
};

export default Avatar;
