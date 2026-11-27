import { useId, useState } from "react";
import { Invoice } from "../services/InvoiceService";
import { Payment } from "../services/PaymentService";

// Helper function to get the invoice label pretty for display
const getInvoiceLabel = (invoice: Invoice) =>
  `${invoice.id}${invoice.customerName ? ` — ${invoice.customerName}` : ""}`;

type InvoiceFieldProps = {
  payment: Payment;
  invoices: Invoice[];
  onAssignInvoice: (invoice: Invoice | undefined, isAssigned: boolean) => void;
};

export default function InvoiceField({
  payment,
  invoices,
  onAssignInvoice,
}: InvoiceFieldProps) {
  const suggestionsId = useId();
  const [search, setSearch] = useState("");
  const [invoice, setInvoice] = useState<Invoice>();
  const [displayWarning, setDisplayWarning] = useState(false);

  // Filter invoices in the dropdownbased on user search input
  const matchingInvoices = invoices.filter((invoice) =>
    `${invoice.id} ${invoice.customerName ?? ""} ${getInvoiceLabel(invoice)}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  // Handle input change event for the search field, setting the search state and updating the selected invoice ID
  const inputOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const selectedInvoice = invoices.find(
      (invoice) => getInvoiceLabel(invoice) === value,
    );
    setSearch(value);
    setInvoice(selectedInvoice);
    setDisplayWarning(false);
    onAssignInvoice(selectedInvoice, false);
  };

  // Handle select event for the dropdown, setting the selected invoice ID and updating the assigned invoice state
  const selectOnChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setDisplayWarning(false);
    const selectedInvoice = invoices.find(
      (candidate) => candidate.customerName === event.target.value,
    );
    setInvoice(selectedInvoice);
    onAssignInvoice(selectedInvoice, false);
  };

  // Handle button click checking if senderName matches the invoice before assigning
  const onButtonClick = () => {
    if (!invoice || invoice.customerName !== payment.senderName) {
      setDisplayWarning(true);
      return;
    } else {
      onAssignInvoice(invoice, true);
    }
  };

  return (
    <>
      <div className="flex flex-1 flex-col border-t border-gray-200 pt-5">
        <label
          htmlFor="invoice-search"
          className="block text-left text-sm font-medium"
        >
          Find an invoice
        </label>
        <input
          id="invoice-search"
          list={suggestionsId}
          type="search"
          value={search}
          onChange={(event) => {
            inputOnChange(event);
          }}
          placeholder="Search invoice number or customer"
          className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2"
        />

        {/* Datalist for invoice suggestions based on user input   */}
        <datalist id={suggestionsId}>
          {search.trim().length > 0 &&
            matchingInvoices.map((invoice) => (
              <option key={invoice.id} value={getInvoiceLabel(invoice)} />
            ))}
        </datalist>

        {/* Check if user input matches any invoices, if not display warning */}
        {matchingInvoices?.length === 0 && (
          <p className="my-3 text-sm text-red-500" role="status">
            No matching invoices.
          </p>
        )}

        <label
          htmlFor="invoice-choice"
          className="mt-4 block text-left text-sm font-medium"
        >
          Select invoice
        </label>
        <select
          id="invoice-choice"
          value={invoice?.customerName}
          onChange={(event) => {
            selectOnChange(event);
          }}
          className="my-3 block w-full rounded-md border border-gray-300 bg-white px-3 py-2"
        >
          <option value="">Choose an invoice</option>
          {matchingInvoices.map((invoice) => (
            <option key={invoice.id} value={invoice.customerName}>
              {getInvoiceLabel(invoice)}
            </option>
          ))}
        </select>

        {/* Display warning if the selected invoice does not match the payment sender name */}
        {displayWarning && (
          <p className="my-3 text-sm text-red-500" role="status">
            Selected invoice does not match the payment sender name.
          </p>
        )}
        <button
          type="button"
          disabled={!invoice?.customerName}
          onClick={() => {
            onButtonClick();
          }}
          className="mt-auto self-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Assign payment
        </button>
      </div>
    </>
  );
}
