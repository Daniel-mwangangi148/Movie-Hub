import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { registerUser } from "../services/authService";
import Icon from "../components/Icon";

function Register() {

    // Keep field values and validation feedback together while the form is filled out.
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");
    const [serverError, setServerError] = useState("");
    const [success, setSuccess] = useState("");
    // Check required fields and password rules before contacting Firebase.
    const validateForm = () => {
        const newErrors = {};

        // Name
        if (!name.trim()) {
            newErrors.name = "Please enter your full name.";
        }

        // Email
        if (!email.trim()) {
            newErrors.email = "Please enter your email address.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            newErrors.email =
            "Please enter a valid email address.";
        }

        // Password
        if (!password) {
            newErrors.password =
                "Please create a password.";
        }

        // Confirm Password
        if (!confirmPassword) {
            newErrors.confirmPassword =
            "Please confirm your password.";
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword =
            "Passwords do not match.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Create the account, then show the user what to do next.
    const handleRegister = async (e) => {
    e.preventDefault();

    setErrors({});
    setServerError("");

        if (!validateForm()) {
            return;
    }
     

    try {
        setLoading(true);

        console.log("Creating account...", {
            name,
            email,
        });

            if (
                !passwordChecks.length ||
                !passwordChecks.uppercase ||
                !passwordChecks.lowercase ||
                !passwordChecks.number ||
                !passwordChecks.special
                ) {
                setError(
                    "Please create a stronger password."
                );

                return;
             }

        await registerUser(name, email, password);

        console.log("Account created successfully");

        setSuccess(`Welcome to Movie Hub, ${name}!`);

        setTimeout(() => {
        navigate("/verify-email", {
            state: {
            email,
        },
        });
        }, 2000);
    } 
        catch (err) {
            console.log(err);
            console.log(err.code);
            console.log(err.message);
                
            switch (err.code) {
                case "auth/email-already-in-use":
                setServerError(
                              "An account with this email already exists. Please sign in instead."
             );
                break;

                case "auth/invalid-email":
                setServerError(
                                "Please enter a valid email address (example: name@example.com)."
                );
                break;

                case "auth/weak-password":
                setServerError(
                                "Your password is too short. It must contain at least 6 characters."
                );
                break;

                default:
                setServerError(
                                 "Something unexpected happened while creating your account. Please try again."
                );
            }
        }
    finally {
        setLoading(false);
    }
    };

    const passwordChecks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /\d/.test(password),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };

    const isFormValid =
        name.trim() &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
        passwordChecks.length &&
        passwordChecks.uppercase &&
        passwordChecks.lowercase &&
        passwordChecks.number &&
        passwordChecks.special &&
        password === confirmPassword;

    // Group the account fields and validation feedback into one registration screen.
    return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-slate-900 rounded-2xl p-8 shadow-xl">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            <span className="inline-flex items-center gap-2"><Icon name="film" className="text-red-500" /> Movie Hub</span>
          </h1>

          <p className="text-gray-400 mt-3">
            Create your account
          </p>
        </div>

        <form
            onSubmit={handleRegister}
            className="space-y-5"
        >

          <div>
            <label className="block text-gray-300 mb-2">
              Full Name
            </label>

            <input
                type="text"
                disabled={loading || success}
                required
                placeholder="Enter your name"
                value={name}
                onChange={(e) => {
                    const value = e.target.value;

                    setName(value);

                    setErrors((prev) => ({
                        ...prev,
                        name: value.trim()
                        ? ""
                        : "Please enter your full name.",
                }));
                }}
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
            {errors.name && (
                <p className="text-red-500 text-sm mt-2">
                    {errors.name}
                </p>
            )} 
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Email
            </label>

            <input
              type="email"
                disabled={loading || success}
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                    const value = e.target.value;

                    setEmail(value);

                    let emailError = "";

                    if (!value.trim()) {
                        emailError = "Please enter your email address.";
                    } else if (
                        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
                    ) {
                        emailError =
                        "Please enter a valid email address.";
                    }

                    setErrors((prev) => ({
                        ...prev,
                        email: emailError,
                    }));
                }}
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
            {errors.email && (
                <p className="text-red-500 text-sm mt-2">
                    {errors.email}
                </p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Password
            </label>

            <div className="relative">

                <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                    }}
                    placeholder="Enter your password"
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
            <div className="mt-3 text-sm text-left">

                <p
                    className={
                    passwordChecks.length
                        ? "text-green-500"
                        : "text-gray-400"
                    }
                >
                    {passwordChecks.length ? "✓" : "•"} At least 8 characters
                </p>

                <p
                    className={
                    passwordChecks.uppercase
                        ? "text-green-500"
                        : "text-gray-400"
                    }
                >
                    {passwordChecks.uppercase ? "✓" : "•"} One uppercase letter
                </p>

                <p
                    className={
                    passwordChecks.lowercase
                        ? "text-green-500"
                        : "text-gray-400"
                    }
                >
                    {passwordChecks.lowercase ? "✓" : "•"} One lowercase letter
                </p>

                <p
                    className={
                    passwordChecks.number
                        ? "text-green-500"
                        : "text-gray-400"
                    }
                >
                    {passwordChecks.number ? "✓" : "•"} One number
                </p>

                <p
                    className={
                    passwordChecks.special
                        ? "text-green-500"
                        : "text-gray-400"
                    }
                >
                    {passwordChecks.special ? "✓" : "•"} One special character
                </p>

                </div>
          </div>

          <div>
            <label className="block text-gray-300 mb-2">
              Confirm Password
            </label>

            <div className="relative">

                <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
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
                />

                <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="
                        absolute
                        right-4
                        top-1/2
                        -translate-y-1/2
                        text-xl
                    "
                >
                    <Icon name={showConfirmPassword ? "eyeOff" : "eye"} />
                </button>
            </div>

            {password &&
                confirmPassword &&
                password !== confirmPassword && (
                    <p className="text-red-500 text-sm mt-2">
                        Passwords do not match.
                    </p>
            )}

          </div>

        {serverError && (
            <div className="bg-red-900/30 border border-red-600 rounded-lg p-3">
                <p className="font-semibold text-red-300 mb-1">
                Registration failed
                </p>

                <p className="text-red-300 text-sm">
                {serverError}
                </p>
          </div>
        )}
        
        {success && (
            <div className="bg-green-900/30 border border-green-600 rounded-lg p-4">
                <p className="font-semibold text-green-300">
                Account Created Successfully!
                </p>

                <p className="text-green-200 text-sm mt-1">
                {success}
                </p>

                <p className="text-green-400 text-xs mt-2">
                Redirecting...
                </p>
            </div>
        )}

        {error && (
            <p className="text-red-500 text-sm mt-3">
                {error}
            </p>
        )}

        <button
            type="submit"
            disabled={!isFormValid || loading || success}
            className={`
                w-full
                py-3
                rounded-xl
                font-bold
                transition-all
                duration-300
                ${
                !isFormValid || loading
                    ? "bg-gray-600 cursor-not-allowed opacity-60"
                    : "bg-red-600 hover:bg-red-700 hover:scale-[1.02]"
                }
            `}
            >
                {loading ? (
                    <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Creating Account...
                    </div>
                ) : (
                    "Create Account"
                )}
        </button>

        </form>

        <p className="text-center text-gray-400 mt-8">

          Already have an account?

          <Link
            to="/login"
            className="text-red-500 ml-2 hover:underline"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Register;
