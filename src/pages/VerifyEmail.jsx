import { Link, useLocation } from "react-router-dom";
import { resendVerificationEmail } from "../services/authService";
import { useState } from "react";
import Icon from "../components/Icon";

function VerifyEmail() {
    // Recover the address passed from login and track the resend request.
    const location = useLocation();

    const email = location.state?.email; 
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Request another verification email and explain whether it was sent.
    const handleResendEmail = async () => {
    try {
        setLoading(true);

        await resendVerificationEmail();

        setMessage(
        "Verification email sent successfully."
        );

    } catch (error) {
        console.error(error);

        setMessage(
        "Failed to send verification email."
        );
    } finally {
        setLoading(false);
    }
    };

  // Explain the verification steps and let the visitor request another email.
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
          Verify Your Email
        </h2>

        {/* Message */}
        <p className="text-gray-300 text-lg leading-relaxed">
            We've sent a verification email to:
        </p>

        <p className="text-red-500 font-semibold mt-3 text-lg break-all">
            {email || "your email address"}
        </p>

        <p className="text-gray-400 mt-4">
          Please verify your email before continuing.
        </p>

        {/* Instructions */}
        <div
          className="
            mt-8
            bg-slate-800
            rounded-2xl
            p-6
            text-left
          "
        >
          <h3 className="font-semibold text-white mb-3">
            Don't forget to check:
          </h3>

          <ul className="space-y-2 text-gray-300">
            <li>• Inbox</li>
            <li>• Spam Folder</li>
            <li>• Promotions Tab</li>
          </ul>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col gap-4">

          <button
            onClick={handleResendEmail}
            disabled={loading}
            className="
              bg-red-600
              hover:bg-red-700
              transition
              py-3
              rounded-xl
              font-semibold
            "
          >
            {loading
                ? "Sending..."
                : "Resend Verification Email"}
          </button>

          {message && (
                <p className="text-green-500 mt-3">
                    {message}
                </p>
            )}

          <Link
            to="/login"
            className="
              bg-slate-800
              hover:bg-slate-700
              transition
              py-3
              rounded-xl
              font-semibold
            "
          >
            Go To Login
          </Link>

        </div>

        {/* Help Text */}
        <p className="text-sm text-gray-500 mt-8">
          If you haven't received the email after a few minutes,
          try resending it.
        </p>

      </div>

    </div>
  );
}

export default VerifyEmail;
