"use client";

export default function StatusModal({
  open,
  type = "success",
  title,
  message,
  onClose,
}) {
  if (!open) return null;

  const success = type === "success";

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-zinc-950/45 p-4 backdrop-blur-sm">
      <button
        type="button"
        aria-label="Close status modal"
        className="absolute inset-0"
        onClick={onClose}
      />
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="status-modal-title"
        className="relative w-full max-w-sm rounded-3xl border border-zinc-200 bg-white px-6 pb-6 pt-8 text-center shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid size-8 place-items-center rounded-full text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
        >
          <svg
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <div
          className={`status-icon mx-auto grid size-20 place-items-center rounded-full ${
            success
              ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950"
              : "bg-red-100 text-red-600 dark:bg-red-950"
          }`}
        >
          {success ? (
            <svg
              className="status-check size-11"
              viewBox="0 0 52 52"
              fill="none"
              aria-hidden="true"
            >
              <circle
                className="status-circle"
                cx="26"
                cy="26"
                r="23"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="status-check-path"
                d="M14 27l8 8 16-18"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              className="status-error size-11"
              viewBox="0 0 52 52"
              fill="none"
              aria-hidden="true"
            >
              <circle
                className="status-circle"
                cx="26"
                cy="26"
                r="23"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="status-error-line"
                d="M26 15v15"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle
                className="status-error-dot"
                cx="26"
                cy="38"
                r="2.5"
                fill="currentColor"
              />
            </svg>
          )}
        </div>

        <h2
          id="status-modal-title"
          className="mt-5 text-2xl font-semibold text-zinc-950 dark:text-zinc-50"
        >
          {title}
        </h2>
        {message && (
          <p className="mt-2 text-sm leading-6 text-zinc-500">{message}</p>
        )}
        <button
          type="button"
          onClick={onClose}
          className={`mt-6 h-10 w-full rounded-lg text-sm font-semibold text-white ${
            success
              ? "bg-emerald-600 hover:bg-emerald-700"
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          Continue
        </button>
      </section>
    </div>
  );
}
