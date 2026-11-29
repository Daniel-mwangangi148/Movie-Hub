import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingScreen from "./LoadingScreen";

function GuestRoute({ children }) {
  // Wait for Firebase to restore the session before choosing where to send the visitor.
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
 }
  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default GuestRoute;
