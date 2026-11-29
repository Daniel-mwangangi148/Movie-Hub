import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Favorites from "./pages/Favorites";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";
import VerifyEmail from "./pages/VerifyEmail";
import ForgotPassword from "./pages/ForgotPassword";
import { useTheme } from "./context/themeStore";

function App() {
  // Read the current theme so the matching colors apply to every page.
  const { theme } = useTheme();

  return (
    <div data-theme={theme} className="min-h-screen bg-slate-950 text-white">
      <BrowserRouter>
        {/* Keep page paths in one place, with guards around account-only pages. */}
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/favorites"
            element={
              <ProtectedRoute>
                <Favorites />
              </ProtectedRoute>
            }
          />

          <Route
            path="/movie/:id"
            element={<MovieDetails />}
          />

          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />

          <Route
            path="/register"
            element={
              <GuestRoute>
                <Register />
              </GuestRoute>
            }
          />

          <Route
            path="*"
            element={<NotFound />}
          />

          <Route
              path="/verify-email"
              element={<VerifyEmail />}
          />

          <Route
              path="/forgot-password"
              element={<ForgotPassword />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
