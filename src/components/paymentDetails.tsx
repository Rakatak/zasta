import { Payment } from "../services/PaymentService";


type PaymentDetailsProps = {
  payment: Payment;
};

export default function PaymentDetails({ payment }: PaymentDetailsProps) {

  // Format number depending on the currency supplied
  const formattedAmount = new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: payment.currency || "USD",
  }).format(payment.amount);

  return (
    <div>
      <h3 className="text-lg font-semibold">Payment details</h3>
      <dl className="mt-4 grid gap-4 sm:grid-cols-3">
        <div>
          <dt className="text-sm text-gray-500">Payment amount</dt>
          <dd className="mt-1 font-medium">{formattedAmount}</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-500">Sender name</dt>
          <dd className="mt-1 font-medium">{payment.senderName}</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-500">Reference number</dt>
          <dd className="mt-1 font-medium">{payment.id}</dd>
        </div>
      </dl>
    </div>
  );
}
