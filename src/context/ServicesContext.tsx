import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

import type {ServiceRequestStatus} from '../data/services';

type ServicesContextValue = {
  doNotDisturb: boolean;
  toggleDoNotDisturb: () => void;
  quantities: Record<string, number>;
  requestStatuses: Record<string, ServiceRequestStatus>;
  getQuantity: (serviceId: string) => number;
  incrementQuantity: (serviceId: string) => void;
  decrementQuantity: (serviceId: string) => void;
  submitRequest: (serviceId: string) => void;
  getRequestStatus: (serviceId: string) => ServiceRequestStatus | undefined;
};

const ServicesContext = createContext<ServicesContextValue | null>(null);

const DEFAULT_QUANTITY = 1;

export function ServicesProvider({children}: {children: React.ReactNode}) {
  const [doNotDisturb, setDoNotDisturb] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [requestStatuses, setRequestStatuses] = useState<
    Record<string, ServiceRequestStatus>
  >({});

  const getQuantity = useCallback(
    (serviceId: string) => quantities[serviceId] ?? DEFAULT_QUANTITY,
    [quantities],
  );

  const incrementQuantity = useCallback((serviceId: string) => {
    setQuantities(current => ({
      ...current,
      [serviceId]: (current[serviceId] ?? DEFAULT_QUANTITY) + 1,
    }));
  }, []);

  const decrementQuantity = useCallback((serviceId: string) => {
    setQuantities(current => {
      const next = (current[serviceId] ?? DEFAULT_QUANTITY) - 1;
      if (next <= 0) {
        return current;
      }
      return {...current, [serviceId]: next};
    });
  }, []);

  const submitRequest = useCallback((serviceId: string) => {
    setRequestStatuses(current => ({
      ...current,
      [serviceId]: 'submitted',
    }));
  }, []);

  const getRequestStatus = useCallback(
    (serviceId: string) => requestStatuses[serviceId],
    [requestStatuses],
  );

  const toggleDoNotDisturb = useCallback(() => {
    setDoNotDisturb(current => !current);
  }, []);

  const value = useMemo(
    () => ({
      doNotDisturb,
      toggleDoNotDisturb,
      quantities,
      requestStatuses,
      getQuantity,
      incrementQuantity,
      decrementQuantity,
      submitRequest,
      getRequestStatus,
    }),
    [
      doNotDisturb,
      toggleDoNotDisturb,
      quantities,
      requestStatuses,
      getQuantity,
      incrementQuantity,
      decrementQuantity,
      submitRequest,
      getRequestStatus,
    ],
  );

  return (
    <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>
  );
}

export function useServices() {
  const context = useContext(ServicesContext);
  if (!context) {
    throw new Error('useServices must be used within ServicesProvider');
  }
  return context;
}
