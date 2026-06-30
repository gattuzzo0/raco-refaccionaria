'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const onSubmit = (e) => {
    e.preventDefault();
    if (!/.+@.+\..+/.test(email)) {
      toast.error('Ingresa un correo válido');
      return;
    }
    toast.success('¡Listo! Revisa tu correo para tu cupón');
    setEmail('');
  };
  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <Input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="tucorreo@ejemplo.com"
        aria-label="Correo electrónico"
        className="h-11 flex-1 border-0 bg-primary-foreground text-foreground placeholder:text-muted-foreground"
      />
      <Button type="submit" size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary-dark">Suscribirme</Button>
    </form>
  );
}
