import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import MovieCard from "../components/movies/MovieCard";
import {
  getMovieDetails,
  getSimilarMovies,
  getMovieVideos,
  getMovieCredits,
} from "../services/tmdbApi";

function MovieDetails() {
  const { id } = useParams();
  const location = useLocation();

  const [movie, setMovie] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [cast, setCast] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMovie() {
      setLoading(true);

      try {
        const data = await getMovieDetails(id);
        setMovie(data);

        const similar = await getSimilarMovies(id);
        setSimilarMovies(similar.results.slice(0, 5));
        
        const credits = await getMovieCredits(id);
        console.log("Credits:", credits);
        console.log("Cast:", credits.cast);
        
        setCast(credits.cast.slice(0, 8));

        const videos = await getMovieVideos(id);

        console.log("Videos:", videos.results);

        // Prefer an official trailer, otherwise fall back gracefully
        const selectedTrailer =
          videos.results.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer" &&
              video.official
          ) ||
          videos.results.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer"
          ) ||
          videos.results.find(
            (video) =>
              video.site === "YouTube"
          );

        console.log("Selected Trailer:", selectedTrailer);

        setTrailer(selectedTrailer || null);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-950 text-white">
        <h2 className="text-2xl font-semibold">
          Loading movie...
        </h2>
      </div>
    );
  }

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : poster;

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Hero Banner */}
      <div
        className="relative h-[70vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(${backdrop})`,
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">

          <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
            {movie.title}
          </h1>

          <p className="text-yellow-400 text-2xl mb-6">
            ⭐ {movie.vote_average.toFixed(1)}
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {movie.genres.map((genre) => (
              <span
                key={genre.id}
                className="bg-red-600 px-4 py-2 rounded-full"
              >
                {genre.name}
              </span>
            ))}
          </div>

          {trailer && (
            <button
              onClick={() => setShowTrailer(true)}
              className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-xl text-lg font-bold transition"
            >
              ▶ Watch Trailer
            </button>
          )}

        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        <Link
          to={location.state?.from || "/"}
          className="inline-block mb-10 text-red-500 font-semibold hover:underline"
        >
          ← Back to Movies
        </Link>

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <img
              src={poster}
              alt={movie.title}
              className="rounded-2xl shadow-2xl hover:scale-105 transition duration-500"
            />
          </div>

          <div className="md:col-span-2">

            <p className="text-gray-400 mb-3">
              <strong>Release Date:</strong> {movie.release_date}
            </p>

            <p className="text-gray-400 mb-3">
              <strong>Runtime:</strong> {movie.runtime} minutes
            </p>

            <p className="text-gray-400 mb-8">
              <strong>Language:</strong>{" "}
              {movie.original_language.toUpperCase()}
            </p>

            <h2 className="text-3xl font-bold mb-4">
              Overview
            </h2>

            <p className="leading-9 text-xl text-gray-300">
              {movie.overview}
            </p>

          </div>

        </div>
        
        {/* Top Cast */}

        <div className="mt-20">

          <h2 className="text-4xl font-bold mb-10 border-l-4 border-red-500 pl-4">
            🎭 Top Cast
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6">

            {cast.map((actor) => {

              const photo = actor.profile_path
                ? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
                : "https://via.placeholder.com/300x450?text=No+Photo";

              return (
                <div
                  key={actor.cast_id || actor.credit_id}
                  className="text-center"
                >

                  <img
                    src={photo}
                    alt={actor.name}
                    className="w-full h-48 object-cover rounded-xl shadow-lg"
                  />

                  <h3 className="mt-3 font-semibold text-sm">
                    {actor.name}
                  </h3>

                  <p className="text-gray-400 text-xs">
                    {actor.character}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

        {/* Similar Movies */}
        <div className="mt-20">

          <h2 className="text-4xl font-bold mb-10 border-l-4 border-red-500 pl-4">
            🎬 You May Also Like
          </h2>

          {similarMovies.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {similarMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                />
              ))}
            </div>
          ) : (
            <p className="text-gray-400">
              No similar movies available.
            </p>
          )}

        </div>

      </div>

      {/* Trailer Modal */}
      {showTrailer && trailer && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

          <div className="relative w-11/12 max-w-5xl">

            <button
              onClick={() => setShowTrailer(false)}
              className="absolute -top-12 right-0 text-white text-4xl hover:text-red-500"
            >
              ✕
            </button>

            <iframe
              className="w-full aspect-video rounded-xl"
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
              title={trailer.name}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />

          </div>

        </div>
      )}

    </div>
  );
}

export default MovieDetails;