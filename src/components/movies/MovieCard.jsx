function MovieCard({ movie }) {
  const poster = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 hover:scale-105">
      <img
        src={poster}
        alt={movie.title}
        className="w-full h-80 object-cover"
      />

      <div className="p-4">
        <h2 className="font-bold text-lg line-clamp-2">
          {movie.title}
        </h2>

        <div className="flex justify-between mt-3 text-sm text-gray-600">
          <span>⭐ {movie.vote_average.toFixed(1)}</span>

          <span>{movie.release_date}</span>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;