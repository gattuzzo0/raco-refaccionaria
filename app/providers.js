'use client';

import { StoreProvider } from '@/components/store-provider';
import { Toaster } from '@/components/ui/sonner';

export function Providers({ children }) {
  return (
    <StoreProvider>
      {children}
      <Toaster richColors position="top-center" closeButton />
    </StoreProvider>
  );
}
