import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { API, getError } from "../api";
import { userSlice } from "../Redux/userSlice";

const Register = () => {
  const token = useSelector((state) => state.user.token);
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(`${API}/auth/register`, form)
      // the backend returns a token too, so the user is logged in directly
      .then((res) => dispatch(userSlice.actions.login(res.data.data)))
      .catch((err) => setError(getError(err)));
  };

  if (token) return <Navigate to="/" />;

  return (
    <div className="auth-page">
      <div className="auth-side">
        <h1>Warraq</h1>
        <p>Build your shelf and meet people who read like you.</p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Create an account</h2>
        <label>
          Name
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>
        <label>
          Username
          <input
            type="text"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
        </label>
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
        <button className="btn" type="submit">Create account</button>
        <p>
          Have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
