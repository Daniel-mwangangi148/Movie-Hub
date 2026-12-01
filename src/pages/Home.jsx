import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import {
  getPopularMovies,
  getTrendingMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  searchMovies,
  getGenres,
  discoverMovies,
} from "../services/tmdbApi";

import MovieCard from "../components/movies/MovieCard";
import Navbar from "../components/layout/Navbar";
import Pagination from "../components/Pagination";
import MovieCardSkeleton from "../components/movies/MovieCardSkeleton";
import GenreFilter from "../components/movies/GenreFilter";
import { useCallback } from "react";
import TrendingSection from "../components/movies/TrendingSection";
import Icon from "../components/Icon";

function Home() {
  // Keep the movie list, filters, and featured picks in state as the visitor browses.
  const location = useLocation();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || ""
  );

  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState(
    location.state?.restoreHomeContext?.category || "popular"
  );
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(
    location.state?.restoreHomeContext?.selectedGenre ?? null
  );

  const page = Number(searchParams.get("page")) || 1;
  const [featuredMovies, setFeaturedMovies] = useState([]);


  // Store the current page in the URL so refreshes keep the same results page.
  const setPage = useCallback((newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", newPage);
    setSearchParams(params);
  }, [searchParams, setSearchParams]);

  const [totalPages, setTotalPages] = useState(1);

  // Debounce Search
  // Load genres once so the filter can show the options TMDB provides.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Wait briefly after typing so we do not send a search request for every keystroke.
  useEffect(() => {
    async function loadGenres() {
      try {
        const data = await getGenres();
        setGenres(data.genres);
      } catch (error) {
        console.error(error);
      }
    }

    loadGenres();
  }, []);

  // Fetch Movies
  // Fetch the list that matches the search, category, genre, and page selection.
  useEffect(() => {
    async function loadMovies() {
      setLoading(true);

      try {
        let data;

        if (selectedGenre) {
          data = await discoverMovies(selectedGenre, page);
        } else if (debouncedSearchTerm.trim() !== "") {
          data = await searchMovies(debouncedSearchTerm, page);
        } else {
          switch (category) {
            case "trending":
            data = await getTrendingMovies(page);

            if (page === 1) {
              setFeaturedMovies(data.results.slice(0, 5));
            }

            break;

            case "topRated":
              data = await getTopRatedMovies(page);
              break;

            case "upcoming":
              data = await getUpcomingMovies(page);
              break;

            default:
              data = await getPopularMovies(page);
          }
        }

        setMovies(data.results);
        setTotalPages(data.total_pages);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, [debouncedSearchTerm, page, category, selectedGenre]);

  // Restore the captured list position after the movie cards have rendered again.
  useEffect(() => {
    const scrollY = location.state?.restoreScrollY;

    if (loading || typeof scrollY !== "number") return;

    const frame = requestAnimationFrame(() => {
      window.scrollTo(0, scrollY);
    });

    return () => cancelAnimationFrame(frame);
  }, [loading, location.key, location.state]);

  // Give the heading a friendly name for the current category.
  const categoryTitles = {
  trending: "Trending Movies",
  popular: "Popular Movies",
  topRated: "Top Rated Movies",
  upcoming: "Upcoming Movies",
};

  // Assemble the landing page from the banner, filters, movie cards, and page controls.
  return (
    <>
      <Navbar
        searchTerm={searchTerm}
        onSearchChange={(value) => {
          setSearchTerm(value);

          const params = new URLSearchParams(searchParams);

          if (value.trim()) {
            params.set("search", value);
          } else {
            params.delete("search");
          }

          params.set("page", 1);
          setSearchParams(params);
        }}

        onClearSearch={() => {
          setSearchTerm("");
          setDebouncedSearchTerm("");

          const params = new URLSearchParams(searchParams);
          params.delete("search");
          params.set("page", 1);

          setSearchParams(params);
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-10">

        {!debouncedSearchTerm &&
          category === "trending" &&
          featuredMovies.length > 0 && (
            <TrendingSection movies={featuredMovies} />
        )}

        <div className="mb-10">
          <h1 className="text-5xl font-bold text-white">
            {debouncedSearchTerm
              ? "Search Results"
              : categoryTitles[category]}
          </h1>

          <p className="text-gray-400 mt-3 text-lg">
            {debouncedSearchTerm
              ? `Showing results for "${debouncedSearchTerm}"`
              : `Browse the latest ${categoryTitles[category].toLowerCase()}.`}
          </p>
        </div>

        {!debouncedSearchTerm && (
          <div className="flex flex-wrap gap-4 mb-10">

            {/* Buttons */}        
          <button
            onClick={() => {
              setCategory("trending");
              setSelectedGenre(null);
              setPage(1);
            }}
            className={`px-5 py-2 rounded-lg transition ${
              category === "trending"
                ? "bg-red-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            <span className="inline-flex items-center gap-2"><Icon name="flame" size={18} /> Trending</span>
          </button>

          <button
            onClick={() => {
              setCategory("popular");
              setSelectedGenre(null);
              setPage(1);
            }}
            className={`px-5 py-2 rounded-lg transition ${
              category === "popular"
                ? "bg-red-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            <span className="inline-flex items-center gap-2"><Icon name="star" size={18} /> Popular</span>
          </button>

          <button
            onClick={() => {
              setCategory("topRated");
              setSelectedGenre(null);
              setPage(1);
            }}
            className={`px-5 py-2 rounded-lg transition ${
              category === "topRated"
                ? "bg-red-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            <span className="inline-flex items-center gap-2"><Icon name="award" size={18} /> Top Rated</span>
          </button>

          <button
            onClick={() => {
              setCategory("upcoming");
              setSelectedGenre(null);
              setPage(1);
            }}
            className={`px-5 py-2 rounded-lg transition ${
              category === "upcoming"
                ? "bg-red-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            <span className="inline-flex items-center gap-2"><Icon name="calendar" size={18} /> Upcoming</span>
          </button>

        </div>
        )}

        {!debouncedSearchTerm && (
            <GenreFilter
              genres={genres}
              selectedGenre={selectedGenre}
              onGenreChange={(genreId) => {
                setSelectedGenre(genreId);
                setPage(1);
              }}
            />
          )}

        {movies.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold text-red-500">
              No Movies Found
            </h2>

            <p className="text-gray-400 mt-4">
              Try searching for a different movie title.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">

              {loading
                ? Array.from({ length: 20 }).map((_, index) => (
                    <MovieCardSkeleton key={index} />
                  ))
                : movies.map((movie) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      returnContext={{ category, selectedGenre }}
                    />
                  ))}

            </div>

            {!loading && (
              <Pagination
                page={page}
                totalPages={totalPages}
                setPage={setPage}
              />
            )}
          </>
        )}

      </div>
    </>
  );
}

export default Home;
