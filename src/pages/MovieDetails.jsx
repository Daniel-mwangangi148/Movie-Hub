import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import MovieCard from "../components/movies/MovieCard";
import {
  getMovieDetails,
  getSimilarMovies,
  getMovieVideos,
  getMovieCredits,
  getMovieReviews,
} from "../services/tmdbApi";
import Icon from "../components/Icon";

function MovieDetails() {
  // Read the movie ID from the address and keep each detail section in state.
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const moviesPath = location.state?.from || "/";

  // Return to the originating list and pass its saved scroll position back to Home.
  const handleBackToMovies = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    navigate(moviesPath, {
      state: {
        restoreScrollY: location.state?.scrollY,
        restoreHomeContext: location.state?.homeContext,
      },
    });
  };

  const [movie, setMovie] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [cast, setCast] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [showTrailer, setShowTrailer] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  // Load the movie and its related cast, reviews, trailer, and similar titles together.
  useEffect(() => {
    async function loadMovie() {
      setLoading(true);
      setMovie(null);
      setLoadError("");
      setSimilarMovies([]);
      setCast([]);
      setTrailer(null);
      setReviews([]);

      try {
        const data = await getMovieDetails(id);
        setMovie(data);

        // Optional movie sections can fail independently without hiding the movie itself.
        const [similarResult, creditsResult, videosResult, reviewsResult] =
          await Promise.allSettled([
            getSimilarMovies(id),
            getMovieCredits(id),
            getMovieVideos(id),
            getMovieReviews(id),
          ]);

        if (similarResult.status === "fulfilled") {
          setSimilarMovies(similarResult.value.results?.slice(0, 5) || []);
        }

        if (creditsResult.status === "fulfilled") {
          setCast(creditsResult.value.cast?.slice(0, 8) || []);
        }

        const videos =
          videosResult.status === "fulfilled" ? videosResult.value.results || [] : [];

        if (reviewsResult.status === "fulfilled") {
          setReviews(reviewsResult.value.results || []);
        }

        // Prefer an official trailer, otherwise fall back gracefully
        const selectedTrailer =
          videos.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer" &&
              video.official
          ) ||
          videos.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer"
          ) ||
          videos.find(
            (video) =>
              video.site === "YouTube"
          );

        setTrailer(selectedTrailer || null);

      } catch (error) {
        console.error(error);
        setLoadError(
          error.response?.status === 404
            ? "We couldn't find that movie. It may have been removed or the link may be incorrect."
            : "We couldn't load this movie right now. Please try again."
        );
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

  if (!movie) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
        <h1 className="text-3xl font-bold">Movie unavailable</h1>
        <p className="mt-3 max-w-md text-gray-400">
          {loadError || "We couldn't find that movie."}
        </p>
        <Link
          to={moviesPath}
          onClick={handleBackToMovies}
          className="mt-8 rounded-xl bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-700"
        >
          Back to movies
        </Link>
      </div>
    );
  }

  // Prepare display values and fallbacks for details that may be missing from TMDB.
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : poster;

  const budget =
    movie.budget > 0
      ? `$${movie.budget.toLocaleString()}`
      : "Not Available";

  const revenue =
    movie.revenue > 0
      ? `$${movie.revenue.toLocaleString()}`
      : "Not Available";

  const companies =
    movie.production_companies.length > 0
      ? movie.production_companies.map((c) => c.name).join(", ")
      : "Not Available";

  const countries =
    movie.production_countries.length > 0
      ? movie.production_countries.map((c) => c.name).join(", ")
      : "Not Available";

  // Present the movie overview first, followed by its videos, reviews, and similar titles.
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

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6 theme-image-hero">

          <h1 className="text-5xl md:text-7xl font-extrabold mb-3">
            {movie.title}
          </h1>

          {movie.tagline && (
            <p className="italic text-xl text-gray-300 mb-6">
              "{movie.tagline}"
            </p>
          )}

          <p className="text-yellow-400 text-2xl mb-6 inline-flex items-center gap-2">
            <Icon name="star" filled /> {movie.vote_average.toFixed(1)}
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
              <span className="inline-flex items-center gap-2"><Icon name="play" /> Watch Trailer</span>
            </button>
          )}

        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        <Link
          to={moviesPath}
          onClick={handleBackToMovies}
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

          <div className="md:col-span-2 bg-slate-900 rounded-2xl p-8 shadow-lg">

            <div className="space-y-3 text-lg text-gray-300">

              <p>
                <strong className="text-white">Release Date:</strong>{" "}
                {movie.release_date}
              </p>

              <p>
                <strong className="text-white">Runtime:</strong>{" "}
                {movie.runtime} minutes
              </p>

              <p>
                <strong className="text-white">Language:</strong>{" "}
                {movie.original_language.toUpperCase()}
              </p>

              <p>
                <strong className="text-white">Status:</strong>{" "}
                {movie.status}
              </p>

              <p>
                <strong className="text-white">Budget:</strong>{" "}
                {budget}
              </p>

              <p>
                <strong className="text-white">Revenue:</strong>{" "}
                {revenue}
              </p>

              <p>
                <strong className="text-white">Production Companies:</strong>{" "}
                {companies}
              </p>

              <p>
                <strong className="text-white">Production Countries:</strong>{" "}
                {countries}
              </p>
            </div>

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
            Top Cast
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

        {/* Movie Reviews */}
        <div className="mt-20">

          <h2 className="text-4xl font-bold mb-10 border-l-4 border-red-500 pl-4">
            User Reviews
          </h2>

          {reviews.length > 0 ? (
            <div className="space-y-8">

              {reviews.slice(0, 5).map((review) => (

                <div
                  key={review.id}
                  className="bg-slate-900 rounded-2xl p-6 shadow-lg"
                >

                  <div className="flex justify-between items-center mb-4">

                    <div>

                      <h3 className="text-xl font-bold">
                        {review.author}
                      </h3>

                      <p className="text-gray-400 text-sm">
                        {new Date(review.created_at).toLocaleDateString()}
                      </p>

                    </div>

                    {review.author_details.rating && (

                      <span className="bg-yellow-500 text-black px-3 py-1 rounded-full font-bold">

                        <span className="inline-flex items-center gap-1"><Icon name="star" size={16} filled /> {review.author_details.rating}/10</span>

                      </span>

                    )}

                  </div>

                  <p className="text-gray-300 leading-8 line-clamp-6">
                    {review.content}
                  </p>

                </div>

              ))}

            </div>

          ) : (

            <p className="text-gray-400">
              No reviews available.
            </p>

          )}

        </div>

        {/* Similar Movies */}
        <div className="mt-20">

          <h2 className="text-4xl font-bold mb-10 border-l-4 border-red-500 pl-4">
            You May Also Like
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
