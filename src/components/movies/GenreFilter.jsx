import Icon from "../Icon";

function GenreFilter({
  genres,
  selectedGenre,
  onGenreChange,
}) {
  // Keep genre selection in the parent so it can refresh the movie results.
  // Show the available genres and pass each choice back to the movie list.
  return (
    <div className="mb-10">

      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Icon name="cast" className="text-red-500" /> Genres
      </h2>

      <div className="max-w-sm">

        <select
          value={selectedGenre || ""}
          onChange={(e) =>
            onGenreChange(
              e.target.value === ""
                ? null
                : Number(e.target.value)
            )
          }
          className="
            w-full
            bg-slate-900
            border
            border-slate-700
            rounded-xl
            px-4
            py-3
            text-white
            focus:outline-none
            focus:ring-2
            focus:ring-red-500
            focus:border-red-500
            transition
            cursor-pointer
          "
        >
          <option value="">
            All Genres
          </option>

          {genres.map((genre) => (
            <option
              key={genre.id}
              value={genre.id}
            >
              {genre.name}
            </option>
          ))}
        </select>

      </div>

    </div>
  );
}

export default GenreFilter;
