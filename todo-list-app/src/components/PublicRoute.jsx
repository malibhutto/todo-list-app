import { Navigate } from "react-router-dom";

export default function PublicRoute({ children }) {
  const user = localStorage.getItem("user");

  // If logged in, redirect away from login/signup to home
  if (user) {
    return <Navigate to="/home" replace />;
  }

  return children; // If not logged in, show the page
}
