function GenreFilter({
  genres,
  selectedGenre,
  onGenreChange,
}) {
  return (
    <div className="mb-10">

      <h2 className="text-2xl font-bold mb-4">
        🎭 Genres
      </h2>

      <div className="flex flex-wrap gap-3">

        <button
          onClick={() => onGenreChange(null)}
          className={`px-4 py-2 rounded-lg transition ${
            selectedGenre === null
              ? "bg-red-600"
              : "bg-slate-800 hover:bg-slate-700"
          }`}
        >
          All
        </button>

        {genres.map((genre) => (
          <button
            key={genre.id}
            onClick={() => onGenreChange(genre.id)}
            className={`px-4 py-2 rounded-lg transition ${
              selectedGenre === genre.id
                ? "bg-red-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            {genre.name}
          </button>
        ))}

      </div>

    </div>
  );
}

export default GenreFilter;