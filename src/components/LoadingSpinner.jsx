function LoadingSpinner() {
  // Show a smaller spinner when only one part of the page is waiting.
  return (
    <div className="flex justify-center items-center py-20">
      <div className="w-12 h-12 border-4 border-gray-600 border-t-red-500 rounded-full animate-spin"></div>
    </div>
  );
}

export default LoadingSpinner;
