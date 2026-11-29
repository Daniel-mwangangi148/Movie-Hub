function Pagination({ page, totalPages, setPage }) {
  // Disable the arrows at either end so users cannot leave the available pages.
  return (
    <div className="flex justify-center items-center gap-6 mt-12">

      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="
          bg-red-500
          hover:bg-red-600
          disabled:bg-gray-700
          disabled:cursor-not-allowed
          px-5
          py-2
          rounded-lg
          transition
        "
      >
        ← Previous
      </button>

      <span className="text-lg font-semibold">
        Page {page} of {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className="
          bg-red-500
          hover:bg-red-600
          disabled:bg-gray-700
          disabled:cursor-not-allowed
          px-5
          py-2
          rounded-lg
          transition
        "
      >
        Next →
      </button>

    </div>
  );
}

export default Pagination;
