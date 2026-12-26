import React from "react";
import { Link } from "react-router-dom";

// opened by the "*" route
const NotFound = () => {
  return (
    <div className="not-found">
      <h1>This page is missing</h1>
      <p>The link may be wrong. <Link to="/">Go back home</Link></p>
    </div>
  );
};

export default NotFound;
