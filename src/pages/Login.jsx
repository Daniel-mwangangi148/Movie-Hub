import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Icon from "../components/Icon";
import {
  loginUser,
  loginWithGoogle,
  logoutUser,
} from "../services/authService";

function Login() {
  // Keep the form fields and feedback messages ready for the sign-in actions.
  // Navigation
  const navigate = useNavigate();

  // Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  // UI State
  const [loading, setLoading] = useState(false);

  const [serverError, setServerError] = useState("");

  // Handle Email/Password Login
  // Sign in with email, then ask unverified users to check their inbox first.
  const handleLogin = async (e) => {
    e.preventDefault();

    setServerError("");

    try {
        setLoading(true);

          const userCredential =
            await loginUser(email, password);

          const user = userCredential.user;

          if (!user.emailVerified) {
            await logoutUser();

            navigate("/verify-email", {
              state: {
                email: user.email,
              },
            });

            return;
          }

          navigate("/");
    } catch (error) {
      console.error(error);

      switch (error.code) {
        case "auth/user-not-found":
          setServerError(
            "No account was found with this email address."
          );
          break;

        case "auth/wrong-password":
          setServerError(
            "Incorrect password. Please try again."
          );
          break;

        case "auth/invalid-credential":
          setServerError(
            "Incorrect email or password."
          );
          break;

        case "auth/invalid-email":
          setServerError(
            "Please enter a valid email address."
          );
          break;

        case "auth/too-many-requests":
          setServerError(
            "Too many failed attempts. Please try again later."
          );
          break;

        default:
          setServerError(
            "Something went wrong while signing in."
          );
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle Google Login
  // Let Firebase handle the Google sign-in window and its result.
  const handleGoogleLogin = async () => {
    setServerError("");

    try {
      setLoading(true);

      await loginWithGoogle();

      navigate("/");
    } catch (error) {
        console.error(error);

        setServerError(
          "Google sign-in was cancelled or failed."
      );
    } finally {
      setLoading(false);
    }
  };

  // Show the email form and alternate Google sign-in action.
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-slate-900 rounded-2xl p-8 shadow-xl">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            <span className="inline-flex items-center gap-2"><Icon name="film" className="text-red-500" /> Movie Hub</span>
          </h1>

          <p className="text-gray-400 mt-3">
            Welcome back!
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <div>
            <label className="block text-gray-300 mb-2">
              Email
            </label>

           <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full
                px-4
                py-3
                rounded-xl
                bg-slate-800
                border
                border-slate-700
                text-white
                focus:border-red-500
                outline-none
              "
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Password
            </label>

            <div className="relative">

              <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="
                      w-full
                      bg-slate-800
                      border
                      border-slate-700
                      rounded-xl
                      px-5
                      py-4
                      pr-14
                      text-white
                      placeholder:text-gray-500
                      focus:border-red-500
                      focus:ring-2
                      focus:ring-red-500/30
                      outline-none
                      transition
                  "
                  placeholder="Enter your password"
              />

              <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                      absolute
                      right-4
                      top-1/2
                      -translate-y-1/2
                      text-xl
                  "
              >
                  <Icon name={showPassword ? "eyeOff" : "eye"} />
              </button>

          </div>
          </div>

          {serverError && (
            <div className="bg-red-900/30 border border-red-600 rounded-lg p-3">
              <p className="font-semibold text-red-300">
                Login Failed
              </p>

              <p className="text-red-300 text-sm mt-1">
                {serverError}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-red-600
              hover:bg-red-700
              disabled:bg-red-800
              disabled:cursor-not-allowed
              transition
              py-3
              rounded-xl
              font-bold
            "
          >
            {loading ? "Signing In..." : "Login"}
          </button>

        </form>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="
            mt-5
            w-full
            border
            border-slate-700
            py-3
            rounded-xl
            hover:bg-slate-800
            disabled:bg-slate-900
            disabled:text-gray-500
            disabled:cursor-not-allowed
            transition
          "
        >
          Continue with Google
        </button>

        <p className="text-center text-gray-400 mt-8">

          Don't have an account?

          <Link
            to="/register"
            className="text-red-500 ml-2 hover:underline"
          >
            Register
          </Link>

          <Link
              to="/forgot-password"
              className="
                  block
                  text-right
                  mt-2
                  mb-6
                  text-sm
                  text-red-500
                  hover:text-red-400
                  transition
              "
          >
              Forgot Password?
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;
