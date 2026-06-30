'use client';

import { openWhatsApp } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

export default function WhatsAppButton({ phone, text, className, children, ...props }) {
  return (
    <button
      type="button"
      onClick={() => openWhatsApp(phone, text)}
      className={cn(className)}
      {...props}
    >
      {children}
    </button>
  );
}
