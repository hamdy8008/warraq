import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

// the frame around every protected page.
// props.children is the page itself
const Layout = (props) => {
  const { token, user } = useSelector((state) => state.user);

  // not logged in? go to the login page
  if (!token || !user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <TopBar />
        <main>{props.children}</main>
      </div>
    </div>
  );
};

export default Layout;
