import React, { createContext, useContext } from 'react';
import { InvoiceService } from '../services/InvoiceService';
import { PaymentService } from '../services/PaymentService';

export interface AppServices {
  invoiceService: InvoiceService;
  paymentService: PaymentService;
}

// Instantiate global singletons for shared global state

const defaultServices: AppServices = {
  invoiceService: new InvoiceService(),
  paymentService: new PaymentService(),
};

const ServiceContext = createContext<AppServices>(defaultServices);

interface ServiceProviderProps {
  children: React.ReactNode;
  services?: AppServices; // Optional override for testing
}

// Provide services for root level context
export const ServiceProvider: React.FC<ServiceProviderProps> = ({ 
  children, 
  services = defaultServices 
}) => {
  return (
    <ServiceContext.Provider value={services}>
      {children}
    </ServiceContext.Provider>
  );
};

export const useServices = (): AppServices => useContext(ServiceContext);
