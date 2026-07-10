import { Link } from "react-router-dom";

function Navbar({
  searchTerm,
  onSearchChange,
  onClearSearch,
}) {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950 border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <span className="text-3xl">🎬</span>

          <div>
            <h1 className="text-2xl font-bold text-white">
              MOVIE HUB
            </h1>

            <p className="text-xs text-gray-400">
              Discover • Watch • Enjoy
            </p>
          </div>
        </Link>

        <Link
          to="/favorites"
          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-red-600 transition"
        >
          ❤️ Favorites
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
              onClick={() => {
                console.log("Clear button clicked");
                onClearSearch();
              }}
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-gray-400
                hover:text-red-500
                transition
                text-xl
                z-10
              "
            >
              ✕
            </button>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;