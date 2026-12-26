import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { API, getError } from "../api";
import { userSlice } from "../Redux/userSlice";

const Login = () => {
  const token = useSelector((state) => state.user.token);
  const dispatch = useDispatch();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(`${API}/auth/login`, form)
      .then((res) => dispatch(userSlice.actions.login(res.data.data)))
      .catch((err) => setError(getError(err)));
  };

  // when the token is saved, this component renders again and goes to home
  if (token) return <Navigate to="/" />;

  return (
    <div className="auth-page">
      <div className="auth-side">
        <h1>Warraq</h1>
        <p>Talk about the book you just closed.</p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Login</button>
        <p>
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
