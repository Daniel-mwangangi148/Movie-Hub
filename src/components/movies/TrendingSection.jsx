import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function TrendingSection({ movies }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    if (!movies.length) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === movies.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [movies]);

  if (!movies.length) return null;

  const movie = movies[currentIndex];

  if (!movie) return null;

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "";

  const previousMovie = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? movies.length - 1 : prev - 1
    );
  };

  const nextMovie = () => {
    setCurrentIndex((prev) =>
      prev === movies.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      className="
        relative
        h-[125]
        rounded-3xl
        overflow-hidden
        mb-14
        bg-cover
        bg-center
        transition-all
        duration-700
      "
      style={{
        backgroundImage: `url(${backdrop})`,
      }}
      onMouseMove={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-black via-black/70 to-transparent" />

      {/* Previous Button */}
        <button
        onClick={previousMovie}
        className={`
            absolute
            left-6
            top-1/2
            -translate-y-1/2
            z-20
            bg-black/40
            backdrop-blur
            hover:bg-red-600
            transition-all
            duration-300
            ${showControls ? "opacity-100" : "opacity-0"}
            p-4
            rounded-full
            text-3xl
        `}
        >
        ❮
        </button>

      {/* Next Button */}
      <button
        onClick={nextMovie}
        className={`
            absolute
            right-6
            top-1/2
            -translate-y-1/2
            z-20
            bg-black/40
            backdrop-blur
            hover:bg-red-600
            transition-all
            duration-300
            ${showControls ? "opacity-100" : "opacity-0"}
            p-4
            rounded-full
            text-3xl
        `}
        >
        ❯
        </button>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-10 md:p-16">

        <span className="text-red-500 font-bold text-xl mb-4">
          🔥 Trending This Week
        </span>

        <h2 className="text-5xl md:text-7xl font-extrabold max-w-3xl mb-5">
          {movie.title}
        </h2>

        {/* Movie Stats */}
        <div className="flex flex-wrap items-center gap-5 mb-6 text-lg">

          <span className="text-yellow-400 font-semibold">
            ⭐ {movie.vote_average.toFixed(1)}
          </span>

          <span className="text-gray-300">
            {movie.release_date?.slice(0, 4)}
          </span>

          <span className="bg-red-600 px-3 py-1 rounded-full text-sm">
            Trending
          </span>

        </div>

        <p className="text-gray-300 text-lg max-w-2xl line-clamp-3 mb-6">
          {movie.overview}
        </p>

        <p className="text-gray-400 mb-8">
          Popularity: {Math.round(movie.popularity).toLocaleString()}
        </p>

        {/* Buttons */}
        <div className="flex gap-4">

          <Link
            to={`/movie/${movie.id}`}
            className="
              bg-red-600
              hover:bg-red-700
              px-8
              py-3
              rounded-xl
              font-semibold
              transition
            "
          >
            ▶ View Details
          </Link>

          <button
            className="
              bg-white/20
              hover:bg-white/30
              backdrop-blur
              px-8
              py-3
              rounded-xl
              font-semibold
              transition
            "
          >
            ❤️ My List
          </button>

        </div>

        {/* Navigation Dots */}
        <div className="flex gap-3 mt-10">

          {movies.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`transition-all duration-300 rounded-full ${
                currentIndex === index
                  ? "w-8 h-3 bg-red-500"
                  : "w-3 h-3 bg-gray-400 hover:bg-white"
              }`}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default TrendingSection;