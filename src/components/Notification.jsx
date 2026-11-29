function Notification({ message, type = "info" }) {
  // Render nothing when there is no message to show.
  if (!message) return null;

  // Match the notice colors to whether the message is informational or an outcome.
  const styles = {
    info: "bg-blue-900/30 border-blue-500 text-blue-300",
    success: "bg-green-900/30 border-green-500 text-green-300",
    error: "bg-red-900/30 border-red-500 text-red-300",
  };

  return (
    <div
      className={`
        border
        rounded-xl
        px-4
        py-3
        mb-4
        ${styles[type]}
      `}
    >
      {message}
    </div>
  );
}

export default Notification;
