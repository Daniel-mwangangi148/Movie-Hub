import Icon from "./Icon";

function LoadingScreen() {
  // Use a full-page loader while the app is restoring a session or opening a route.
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
      {/* Brand mark stays visible while the full page is loading. */}
      <div className="mb-4 text-red-500 animate-bounce">
        <Icon name="film" size={56} />
      </div>

      {/* Name the app so the loading screen still feels connected to the page. */}
      <h1 className="text-3xl font-bold mb-3">
        Movie Hub
      </h1>

      {/* Animated ring shows that the app is still working. */}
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

      {/* Short status text explains why the page has not appeared yet. */}
      <p className="mt-5 text-gray-400">
        Loading amazing movies...
      </p>
    </div>
  );
}

export default LoadingScreen;
