import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import { logoutUser } from "../../services/authService";
import Icon from "../Icon";
import { useTheme } from "../../context/themeStore";

function Navbar({
  searchTerm,
  onSearchChange,
  onClearSearch,
}) {
  // Read the signed-in account and theme so the header can show the right menu actions.
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);
  // Use the account's initials when there is no profile photo.
  const initials = user?.displayName
    ? user.displayName
        .split(" ")
        .map((name) => name[0])
        .join("")
        .toUpperCase()
    : user?.email?.charAt(0).toUpperCase();

  // Sign out and close the profile menu once Firebase confirms it.
  const handleLogout = async () => {
    try {
      await logoutUser();
      setShowMenu(false);
    } catch (err) {
      console.error(err);
    }
  };

  // Close the profile menu when the visitor clicks outside it.
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // Keep search and account actions together in the app's main navigation.
  return (
    <nav className="sticky top-0 z-50 bg-slate-950 border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <Icon name="film" size={32} className="text-red-500" />

          <div>
            <h1 className="text-2xl font-bold text-white">
              MOVIE HUB
            </h1>

            <p className="text-xs text-gray-400">
              Discover • Watch • Enjoy
            </p>
          </div>
        </Link>

        {/* Search */}
        <div className="relative w-96">

          <input
            type="text"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="
              w-full
              bg-slate-900
              border
              border-slate-700
              rounded-full
              pl-5
              pr-12
              py-3
              text-white
              placeholder:text-gray-500
              focus:border-red-500
              focus:ring-2
              focus:ring-red-500/30
              outline-none
              transition-all
              duration-300
            "
          />

          {searchTerm && (
            <button
              type="button"
              onClick={onClearSearch}
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-gray-400
                hover:text-red-500
                transition
                text-xl
              "
            >
              <Icon name="close" size={18} />
            </button>
          )}

        </div>

        {/* Profile */}
        <div
          className="relative"
          ref={menuRef}
        >

          <button
              onClick={() => setShowMenu(!showMenu)}
              className="
                  flex
                  flex-col
                  items-center
                  gap-1
              "
          >

              <div
                  className="
                      w-11
                      h-11
                      rounded-full
                      bg-red-600
                      hover:bg-red-700
                      flex
                      items-center
                      justify-center
                      text-white
                      font-bold
                      shadow-lg
                      transition
                  "
              >

                  {user ? (
                      user.photoURL ? (
                          <img
                              src={user.photoURL}
                              alt="Profile"
                              className="w-full h-full rounded-full object-cover"
                          />
                      ) : (
                          initials
                      )
                  ) : (
                      <Icon name="user" />
                  )}

              </div>

              {!user && (
                  <span
                      className="
                          text-sm
                          text-gray-300
                          hover:text-red-500
                          transition"
                  >
                      Login
                  </span>
              )}

          </button>

          {showMenu && (
            !user ? (
              <div
                className="
                  absolute
                  right-0
                  mt-3
                  w-48
                  rounded-2xl
                  bg-slate-900
                  border
                  border-slate-700
                  shadow-2xl
                  overflow-hidden
                "
              >
                <Link
                  to="/login"
                  onClick={() => setShowMenu(false)}
                  className="
                    block
                    px-5
                    py-4
                    hover:bg-slate-800
                    transition
                  "
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setShowMenu(false)}
                  className="
                    block
                    px-5
                    py-4
                    hover:bg-slate-800
                    transition
                  "
                >
                  Register
                </Link>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-pressed={theme === "light"}
                  className="w-full text-left px-5 py-4 hover:bg-slate-800 transition"
                >
                  <span className="inline-flex items-center gap-3"><Icon name={theme === "dark" ? "sun" : "moon"} size={18} /> Switch to {theme === "dark" ? "light" : "dark"} mode</span>
                </button>
              </div>
            ) : (
              <div
                className="
                  absolute
                  right-0
                  mt-3
                  w-72
                  rounded-2xl
                  bg-slate-900
                  border
                  border-slate-700
                  shadow-2xl
                  overflow-hidden
                "
              >
                {/* User Info */}
                <div className="p-5 border-b border-slate-700">
                  <div className="flex items-center gap-4">
                    <div
                      className="
                        w-14
                        h-14
                        rounded-full
                        bg-red-600
                        flex
                        items-center
                        justify-center
                        text-xl
                        font-bold
                      "
                    >
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt="Profile"
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        initials
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        {user.displayName || "Movie Lover"}
                      </h3>

                      <p className="text-sm text-gray-400">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Favorites */}
                <Link
                  to="/favorites"
                  onClick={() => setShowMenu(false)}
                  className="
                    block
                    px-5
                    py-4
                    hover:bg-slate-800
                    transition
                  "
                >
                  <span className="inline-flex items-center gap-3"><Icon name="heart" size={18} /> Favorites</span>
                </Link>

                {/* Future Items */}
                <button
                  disabled
                  className="
                    w-full
                    text-left
                    px-5
                    py-4
                    text-gray-500
                    cursor-not-allowed
                  "
                >
                  <span className="inline-flex items-center gap-3"><Icon name="user" size={18} /> Profile (Coming Soon)</span>
                </button>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-pressed={theme === "light"}
                  className="w-full text-left px-5 py-4 hover:bg-slate-800 transition"
                >
                  <span className="inline-flex items-center gap-3"><Icon name={theme === "dark" ? "sun" : "moon"} size={18} /> Switch to {theme === "dark" ? "light" : "dark"} mode</span>
                </button>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="
                    w-full
                    text-left
                    px-5
                    py-4
                    hover:bg-red-600
                    transition
                  "
                >
                  <span className="inline-flex items-center gap-3"><Icon name="logout" size={18} /> Logout</span>
                </button>
              </div>
            )
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
