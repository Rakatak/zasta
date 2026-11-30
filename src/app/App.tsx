import { useState } from "react";
import PaymentDetails from "../components/paymentDetails";
import FeeSplitter from "../components/feeSplitter";
import InvoiceField from "../components/invoiceField";
import CardContainer from "../components/cardContainer";
import Summary, { type AssignedSplit } from "../components/summaryModal";
import { useInvoiceService } from "../hooks/useInvoiceService";
import { usePaymentService } from "../hooks/usePaymentService";
import Success from "../components/successModal";
import ErrorModal from "../components/errorModal";
import type { Invoice } from "../types";

function App() {

  const { invoices, loading, error, assignPaymentToInvoices } =
  useInvoiceService();
  const { payment, pLoading, pError } = usePaymentService();
  
  // If I had more time, I would have edited the state management to be more uniform
  // The idea would have been to have one reducer that encapsulate the whole workflow, 
  // going through each step: Get Payment -> Assign -> Split Fees -> Confirm
  // The reducer would centralize and unify all states together, 
  // making state managment more streamlined and also the code more readable
  const [isAssigned, setAssigned] = useState<boolean>(false);
  const [isSplitConfirmed, setSplitConfirmed] = useState<boolean>(false);
  const [isSuccess, setSuccess] = useState<boolean>(false);
  const [splits, setSplits] = useState<AssignedSplit[]>([]);
  const [invoice, setInvoice] = useState<Invoice>();

  // loading state for PaymentService and InvoiceService hooks, used to disable the UI while data is being fetched
  let isLoading = loading || pLoading;

  return (
    <div className="text-center">
      <header className="flex min-h-[12vh] flex-row items-center justify-center bg-[#3d30e7] p-5 text-base text-white">
        <h1 className="font-bold text-xl">Zasta Payments Panel - Turbo</h1>
      </header>

      <main
        className={`flex flex-col gap-4 md:flex-row md:px-16 lg:px-32 2xl:px-64 bg-[#efeffd] pt-[60px] pb-[90px] text-base text-black ${isLoading ? " opacity-40 pointer-events-none" : ""}`}
        aria-busy={isLoading}
        aria-disabled={isLoading}
        inert={isLoading}
      >
        <CardContainer headline="Step 1: Assign invoice to payment">
          <PaymentDetails payment={payment} />
          <InvoiceField
            payment={payment}
            invoices={invoices}
            onAssignInvoice={(invoice: Invoice | undefined, isAssigned: boolean) => {
              setInvoice(invoice);
              setAssigned(isAssigned);
            }}
          />
        </CardContainer>

        <CardContainer
          className={`text-left ${!isAssigned ? " opacity-40 pointer-events-none" : ""}`}
          aria-disabled={!isAssigned}
          headline="Step 2: Set fees"
        >
          <FeeSplitter
            amount={payment.amount}
            currency={payment.currency}
            onConfirmSplit={(confirmedSplits) => {
              setSplits(confirmedSplits);
              setSplitConfirmed(true);
            }}
          />
        </CardContainer>
      </main>

      {/* Modal for Summary opens if splits are confirmed */}
      <Summary
        open={isSplitConfirmed}
        splits={splits}
        currency={payment.currency}
        invoice={invoice!}
        onClose={() => setSplitConfirmed(false)}
        onConfirm={() => {
          if (invoice) {
            assignPaymentToInvoices(invoice, payment.id);
            setSplitConfirmed(false);
            setAssigned(false);
            setSuccess(true);
          }
        }}
      />

      {/* Modal for Success opens if fee split was confirmed and is successful */}
      <Success
        open={isSuccess}
        onConfirm={() => {
          window.location.reload();
        }}
      />

      {/* Modal for Error opens if services/hooks return an error */}
      <ErrorModal error={error || pError} />

      {/* Simple footer section */}
      <footer className="flex min-h-[20vh] flex-col items-center bg-[#eaf7f0] py-8">
        <div className="flex flex-col items-center justify-center gap-2 py-4 text-sm text-gray-500 my-auto">
          <button
            type="button"
            onClick={() => {
              window.location.reload();
            }}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            New random payment
          </button>
          <p>© 2026 Robin Steller & Zasta Payments.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
