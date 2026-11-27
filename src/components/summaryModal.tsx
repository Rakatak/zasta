import { useEffect, useMemo, useState } from "react";
import { Invoice } from "../services/InvoiceService";

export type AssignedSplit = {
  id: string;
  name: string;
  amount: number;
};

type SummaryProps = {
  open: boolean;
  splits: AssignedSplit[];
  currency?: string;
  invoice: Invoice;
  onClose: () => void;
  onConfirm: () => void;
};

export default function Summary({
  open,
  splits,
  currency = "USD",
  invoice,
  onClose,
  onConfirm,
}: SummaryProps) {
  const [confirmed, setConfirmed] = useState(false);

  // This calculates the total amount across all splits
  const total = useMemo(
    () => splits.reduce((sum, split) => sum + split.amount, 0),
    [splits],
  );

  useEffect(() => {
    if (open) setConfirmed(false);
  }, [open]);

  if (!open) return null;

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency,
    }).format(amount);

  return (
    <div
      className="summary-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        aria-labelledby="summary-title"
        aria-modal="true"
        className="summary-modal w-full max-w-lg rounded-lg bg-white p-6 text-left shadow-xl"
        role="dialog"
      >
        <header className="flex items-center justify-between gap-4">
          <h2 id="summary-title" className="text-xl font-semibold">
            Review payment assignment
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close summary"
            className="text-2xl leading-none"
          >
            ×
          </button>
        </header>
		
		<p className="mt-4 text-sm text-gray-600">
          Review the amounts before finalizing the assignment.
        </p>

        <p className="mt-4 text-sm">
          Customer Name: {invoice.customerName} | Invoice ID: {invoice.id}
        </p>

        {/* display all fee splits as a list  */}
        {splits.length ? (
          <ul className="mt-4 divide-y divide-gray-200">
            {splits.map((split) => (
              <li key={split.id} className="flex justify-between gap-4 py-2">
                <span>{split.name}</span>
                <span>{formatAmount(split.amount)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4">No assigned splits.</p>
        )}

        <div className="summary-total mt-4 flex justify-between border-t border-gray-200 pt-4">
          <strong>Total assigned</strong>
          <strong>{formatAmount(total)}</strong>
        </div>

        <label className="mt-4 flex items-start gap-2 text-sm">
          <input
            checked={confirmed}
            onChange={(event) => setConfirmed(event.target.checked)}
            type="checkbox"
          />
          I have reviewed these splits and confirm they are correct.
        </label>

        <footer className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-gray-300 px-4 py-2"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!confirmed || splits.length === 0}
            onClick={onConfirm}
            className="rounded-md bg-blue-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Confirm assignment
          </button>
        </footer>
      </section>
    </div>
  );
}
