import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function ProtectedRoute({ children }) {
  // export default function AppProtectedRoute() {
  const user = localStorage.getItem("user"); // or whatever key you stored

  if (!user) {
    toast.error("Session Expired. Login again");
    return <Navigate to="/" replace />; // Redirect to login
  }
  // return <Navigate to="/home" replace />; // Redirect to login

  return children; // If user exists, show the page
}
