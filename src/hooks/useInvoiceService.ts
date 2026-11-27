
import { useState, useEffect, useCallback } from 'react';
import { useServices } from '../context/ServiceContext';
import { Invoice } from '../services/InvoiceService';

export function useInvoiceService() {
  const { invoiceService } = useServices();
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInvoices = useCallback(async () => {
    try {
      setLoading(true);
      const data = await invoiceService.getInvoices();
      setInvoices(JSON.parse(data) as Invoice[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'InvoiceService API error, please try again later');
    } finally {
      setLoading(false);
    }
  }, [invoiceService]);

  useEffect(() => {
    fetchInvoices();
  }, [fetchInvoices]);

  const assignPaymentToInvoices = useCallback(async (invoice: Invoice, paymentId: number) => {
    try {
      setLoading(true);
      await invoiceService.assignPayment(invoice, paymentId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'InvoiceService API error, please try again later');
    } finally {
      setLoading(false);
    }
  }, [invoiceService]);

  return {
    invoices,
    loading,
    error,
    assignPaymentToInvoices
  };
}