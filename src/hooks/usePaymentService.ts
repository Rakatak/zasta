
import { useState, useEffect, useCallback } from 'react';
import { useServices } from '../context/ServiceContext';
import type { Payment } from '../types';

export function usePaymentService() {
  const { paymentService } = useServices();
  const [payment, setPayment] = useState<Payment>("" as unknown as Payment);

  const [pLoading, setLoading] = useState<boolean>(true);
  const [pError, setError] = useState<string | null>(null);


  const fetchPayment = useCallback(async () => {
    const randomPayment = Math.floor(Math.random() * 6) + 1;
    try {
      setLoading(true);
      const data = await paymentService.getPayment(randomPayment);
      if (!data) {
        throw new Error(`Payment ${randomPayment} was not found`);
      }
      setPayment(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'PaymentService API error, please try again later');
    } finally {
      setLoading(false);
    }
  }, [paymentService]);

  useEffect(() => {
    fetchPayment();
  }, [fetchPayment]);

  return {
    payment,
    pLoading,
    pError,
    refresh: fetchPayment
  };
}