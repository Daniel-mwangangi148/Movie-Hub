function MovieCardSkeleton() {
  // Match the movie card shape while its poster and details are loading.
  return (
    <div className="bg-slate-900 rounded-2xl overflow-hidden animate-pulse">

      {/* Poster */}
      <div className="h-[105] bg-slate-800"></div>

      {/* Text */}
      <div className="p-4">

        <div className="h-6 bg-slate-800 rounded w-3/4 mb-4"></div>

        <div className="h-4 bg-slate-800 rounded w-1/2"></div>

      </div>

    </div>
  );
}

export default MovieCardSkeleton;
