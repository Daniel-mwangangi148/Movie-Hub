import Icon from "./Icon";

function LoadingScreen() {
  return (
    <div
      className="
        min-h-screen
        flex
        flex-col
        items-center
        justify-center
        bg-slate-950
        text-white
      "
    >
      {/* Logo */}
      <div className="mb-4 text-red-500 animate-bounce">
        <Icon name="film" size={56} />
      </div>

      {/* App name */}
      <h1 className="text-3xl font-bold mb-3">
        Movie Hub
      </h1>

      {/* Spinner */}
      <div
        className="
          w-12
          h-12
          border-4
          border-slate-700
          border-t-red-600
          rounded-full
          animate-spin
        "
      />

      {/* Loading text */}
      <p className="mt-5 text-gray-400">
        Loading amazing movies...
      </p>
    </div>
  );
}

export default LoadingScreen;
