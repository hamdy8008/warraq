import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { API, authConfig } from "./api";
import { userSlice } from "./Redux/userSlice";
import Layout from "./Components/Layout";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Home from "./Pages/Home";
import Profile from "./Pages/Profile";
import SinglePost from "./Pages/SinglePost";
import Search from "./Pages/Search";
import Chats from "./Pages/Chats";
import NotFound from "./Pages/NotFound";

const App = () => {
  const token = useSelector((state) => state.user.token);
  const mode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  // put the class "light" or "dark" on the body, the CSS does the rest
  useEffect(() => {
    document.body.className = mode;
  }, [mode]);

  // when the app opens, check that the saved token still works
  useEffect(() => {
    if (!token) return;
    axios
      .get(`${API}/users/me`, authConfig())
      .then((res) => dispatch(userSlice.actions.updateUser(res.data.data.user)))
      .catch((err) => {
        // 401 = the token is expired, so logout
        if (err.response && err.response.status === 401) {
          dispatch(userSlice.actions.logout());
        }
      });
  }, [token, dispatch]);

  return (
    <Routes>
      {/* public pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* protected pages: Layout checks the login */}
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/profile/:id" element={<Layout><Profile /></Layout>} />
      <Route path="/posts/:id" element={<Layout><SinglePost /></Layout>} />
      <Route path="/search/:word" element={<Layout><Search /></Layout>} />
      <Route path="/chats" element={<Layout><Chats /></Layout>} />
      <Route path="/chats/:id" element={<Layout><Chats /></Layout>} />

      {/* any other link */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
