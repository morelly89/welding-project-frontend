import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, isLoggedIn, isAuthLoading }) {
  if (isAuthLoading) {
    return <p>Checking authentication...</p>;
  }

  if (!isLoggedIn) {
    return <Navigate to="/" replace state={{ openLogin: true }} />;
  }

  return children;
}

export default ProtectedRoute;
