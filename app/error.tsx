"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center px-4 text-center">
      <h2 className="font-display text-2xl text-charcoal mb-4">
        Something went wrong
      </h2>
      <p className="text-charcoal/70 mb-6 max-w-md text-sm">
        {error.message || "An unexpected error occurred."}
      </p>
      <button
        type="button"
        onClick={reset}
        className="bg-primary hover:bg-primary-dark text-white text-sm uppercase tracking-wider px-6 py-3 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
