// the link of the backend, written once so it is easy to change
export const API = process.env.NODE_ENV === "production" ? "/api" : "http://localhost:4000";

// every protected request must send the token in the headers
export const authConfig = () => {
  return {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  };
};

// get the error message that came from the backend
export const getError = (err) => {
  // if there is no response, the server is not running
  if (!err.response) return "Can't reach the server";
  return err.response.data.message;
};

// "2026-12-20T10:00:00" => "20 Dec, 12:00"
export const showDate = (date) => {
  return new Date(date).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
};

