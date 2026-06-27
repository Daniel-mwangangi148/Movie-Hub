function Navbar({ searchTerm, onSearchChange }) {
  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-red-500">
          MovieHub
        </h1>

        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-80 px-4 py-2 rounded-lg bg-white text-black outline-none focus:ring-2 focus:ring-red-500"
        />
      </div>
    </nav>
  );
}

export default Navbar;