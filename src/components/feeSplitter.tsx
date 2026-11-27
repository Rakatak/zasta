import { useId, useState } from "react";
import type { AssignedSplit } from "./summaryModal";

const fields = [
  { name: "platformFee", label: "Platform fee" },
  { name: "paymentProviderFee", label: "Payment provider fee" },
  { name: "logisticsFee", label: "Logistics fee" },
] as const;

type FeeName = (typeof fields)[number]["name"];

type FeeSplitterProps = {
  amount: number;
  currency?: string;
  onConfirmSplit: (splits: AssignedSplit[]) => void;
};

export default function FeeSplitter({
  amount,
  currency,
  onConfirmSplit,
}: FeeSplitterProps) {
  const id = useId();

  const [fees, setFees] = useState<Record<FeeName, string>>({
    platformFee: "",
    paymentProviderFee: "",
    logisticsFee: "",
  });

  const feeTotalInCents = fields.reduce(
    (total, { name }) => total + Math.round((Number(fees[name]) || 0) * 100),
    0,
  );

  const remainingAmount =
    (Math.round((amount ?? 0) * 100) - feeTotalInCents) / 100;

  const formattedAmount = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: currency || "USD",
  }).format(amount);

  const formattedRemainingAmount = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: currency || "USD",
  }).format(remainingAmount);

  // Builds the fee split and submits it with the remaining merchant amount.
  const confirmSplit = () => {
    const assignedSplits: AssignedSplit[] = fields.map(({ name, label }) => ({
      id: name,
      name: label,
      amount: Math.round((Number(fees[name]) || 0) * 100) / 100,
    }));
    assignedSplits.push({
      id: "remainingAmount",
      name: "Remaining merchant amount",
      amount: remainingAmount,
    });
    onConfirmSplit(assignedSplits);
  };

  return (
    <>
      <h3 id={`${id}-heading`} className="text-lg font-semibold">
        Fee splitter | Total amount: {formattedAmount}
      </h3>
      <div className="grid gap-4 border-t border-gray-200 pt-5 sm:grid-cols-2">
        {fields.map(({ name, label }) => (
          <div key={name}>
            <label
              htmlFor={`${id}-${name}`}
              className="block text-sm font-medium"
            >
              {label}
            </label>
            <input
              id={`${id}-${name}`}
              name={name}
              type="number"
              inputMode="decimal"
              placeholder="0,00"
              min="0"
              step="0.01"
              value={fees[name]}
              onKeyDown={(event) => {
                // Prevent usage of negative number inout with keyboard
                if (event.key === "-") event.preventDefault();
              }}
              onPaste={(event) => {
                // Same with copy/pasting inputs
                if (event.clipboardData.getData("text").includes("-")) {
                  event.preventDefault();
                }
              }}
              onChange={(event) => {
                // update fee values and update variables
                const value = event.currentTarget.value;
                if (value !== "" && Number(value) < 0) return;
                setFees((currentFees) => ({
                  ...currentFees,
                  [name]: value,
                }));
              }}
              className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2"
            />
          </div>
        ))}
        <div className="col-span-2">
          <p className="text-md text-gray-500">
            Remaining merchant amount: {formattedRemainingAmount}
          </p>
          {remainingAmount < 0 && (
            <p className="text-sm text-red-500">
              Remaining amount cannot be negative. Please adjust the fees
              accordingly.
            </p>
          )}
        </div>
      </div>
      <div className="mt-auto text-center">
        <button
          type="button"
          disabled={remainingAmount < 0}
          onClick={confirmSplit}
          className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Confirm split
        </button>
      </div>
    </>
  );
}
