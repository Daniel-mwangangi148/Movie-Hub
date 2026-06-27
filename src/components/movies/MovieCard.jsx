function MovieCard({ movie }) {
  const poster = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div
      style={{
        width: "220px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "10px",
      }}
    >
      <img
        src={poster}
        alt={movie.title}
        style={{
          width: "100%",
          borderRadius: "10px",
        }}
      />

      <h3>{movie.title}</h3>

      <p>⭐ {movie.vote_average}</p>

      <p>{movie.release_date}</p>
    </div>
  );
}

export default MovieCard;