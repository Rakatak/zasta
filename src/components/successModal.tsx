import successCelebration from "../assets/pokal-transparent.svg";

type SummaryProps = {
  open: boolean;
  onConfirm: () => void;
};

// This Success Modal is more sort of a funny insider joke
export default function Success({ open, onConfirm }: SummaryProps) {
  if (!open) return null;

  return (
    <div className="summary-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <section
        aria-labelledby="summary-title"
        aria-modal="true"
        className="summary-modal w-full max-w-lg rounded-lg bg-white p-6 text-center shadow-xl"
        role="dialog"
      >
        <img
          src={successCelebration}
          alt="Trophy for the real winners of invoice management"
          className="mx-auto h-60 w-60"
        />
        <p className="my-9">Wow, you did it!</p>

        <button
          type="button"
          onClick={onConfirm}
          className="rounded-md bg-blue-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Do it again!
        </button>
      </section>
    </div>
  );
}
