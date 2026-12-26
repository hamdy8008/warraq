import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { API, authConfig, getError } from "../api";
import { userSlice } from "../Redux/userSlice";

// props.onSaved = function from the Profile page, it gets the new user data
const EditProfile = (props) => {
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: user.name,
    bio: user.bio,
    favoriteGenre: user.favoriteGenre,
  });
  const [avatar, setAvatar] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", form.name);
    data.append("bio", form.bio);
    data.append("favoriteGenre", form.favoriteGenre);
    if (avatar) data.append("avatar", avatar);

    axios
      .put(`${API}/users/me`, data, authConfig())
      .then((res) => {
        dispatch(userSlice.actions.updateUser(res.data.data.user));
        props.onSaved(res.data.data.user);
      })
      .catch((err) => setError(getError(err)));
  };

  return (
    <form className="edit-profile" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </label>
      <label>
        Bio
        <textarea
          rows="2"
          dir="auto"
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
        />
      </label>
      <label>
        Favorite genre
        <input
          type="text"
          value={form.favoriteGenre}
          onChange={(e) => setForm({ ...form, favoriteGenre: e.target.value })}
        />
      </label>
      <label>
        Photo
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          onChange={(e) => setAvatar(e.target.files[0])}
        />
      </label>
      <button className="btn" type="submit">Save</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
};

export default EditProfile;
