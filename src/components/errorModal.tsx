import { useEffect, useId, useState } from "react";

type ErrorModalProps = {
  error: string | Error | null;
};

export default function ErrorModal({ error }: ErrorModalProps) {
  const id = useId();
  const [dismissed, setDismissed] = useState(false);
  const message = error instanceof Error ? error.message : error;

  useEffect(() => {
    setDismissed(false);
  }, [message]);

  if (!message || dismissed) return null;

  const dismiss = () => setDismissed(true);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <section
        aria-describedby={`${id}-message`}
        aria-labelledby={`${id}-title`}
        aria-modal="true"
        className="w-full max-w-md rounded-lg bg-white p-6 text-left shadow-xl"
        role="alertdialog"
      >
        <h2 id={`${id}-title`} className="text-xl font-semibold text-red-700">
          Something went wrong
        </h2>
        <p id={`${id}-message`} className="mt-4 text-gray-700">
          {message}
        </p>
        <div className="mt-6 text-right">
          <button
            type="button"
            onClick={dismiss}
            className="rounded-md bg-blue-600 px-4 py-2 text-white"
          >
            Close
          </button>
        </div>
      </section>
    </div>
  );
}