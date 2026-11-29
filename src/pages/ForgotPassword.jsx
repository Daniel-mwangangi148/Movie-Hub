import { useState } from "react";
import { Link } from "react-router-dom";
import { resetPassword } from "../services/authService";
import Icon from "../components/Icon";

function ForgotPassword() {
  // Keep the email field and request status for the reset form.
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Ask Firebase to email a password reset link and show the result.
  const handleResetPassword = async () => {
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setError("");

      await resetPassword(email);

      setMessage(
        "Password reset link sent successfully. Please check your email."
      );
    } catch (error) {
      console.error(error);

      setError(
        "Failed to send password reset email. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div
        className="
          w-full
          max-w-xl
          bg-slate-900
          border
          border-slate-800
          rounded-3xl
          shadow-2xl
          p-10
          text-center
        "
      >
        {/* Logo */}
        <div className="mb-6">
          <Icon name="film" size={56} className="text-red-500" />

          <h1 className="text-4xl font-bold text-white mt-3">
            MOVIE HUB
          </h1>
        </div>

        {/* Heading */}
        <h2 className="text-3xl font-bold text-red-500 mb-4">
          Forgot Your Password?
        </h2>

        {/* Description */}
        <p className="text-gray-300 leading-relaxed">
          Enter the email address associated with your account
          and we'll send you a password reset link.
        </p>

        {/* Email Input */}
        <div className="mt-8">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
              w-full
              bg-slate-800
              border
              border-slate-700
              rounded-xl
              px-5
              py-4
              text-white
              placeholder:text-gray-500
              focus:border-red-500
              focus:ring-2
              focus:ring-red-500/30
              outline-none
              transition
            "
          />
        </div>

        {/* Reset Button */}
        <button
            onClick={handleResetPassword}
            disabled={loading}
            className="
                w-full
                mt-6
                bg-red-600
                hover:bg-red-700
                disabled:bg-red-400
                transition
                py-3
                rounded-xl
                font-semibold
            "
        >
            {loading ? "Sending..." : "Send Reset Link"}
        </button>

        {message && (
            <p className="text-green-500 mt-4">
                {message}
            </p>
        )}

        {error && (
            <p className="text-red-500 mt-4">
                {error}
            </p>
        )}

        {/* Back Button */}
        <Link
          to="/login"
          className="
            block
            mt-4
            bg-slate-800
            hover:bg-slate-700
            transition
            py-3
            rounded-xl
            font-semibold
          "
        >
          Back To Login
        </Link>

        {/* Help Text */}
        <p className="text-sm text-gray-500 mt-8">
          Please check your Inbox and Spam folder after sending
          the reset link.
        </p>

      </div>

    </div>
  );
}

export default ForgotPassword;
