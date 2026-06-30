'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, Lock, Truck, CreditCard, ShoppingCart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useStore, FREE_SHIPPING } from '@/components/store-provider';
import { formatPrice } from '@/lib/products';

const emptyForm = {
  nombre: '', apellidos: '', email: '', telefono: '',
  calle: '', ciudad: '', estado: '', cp: '',
  cardName: '', cardNumber: '', expiry: '', cvv: '',
};

export default function CheckoutPage() {
  const { cartItems, subtotal, clearCart } = useStore();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(false);
  const [orderId] = useState(() => 'RAC-' + Math.floor(100000 + Math.random() * 900000));

  const shipping = subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;

  const set = (k) => (e) => {
    let v = e.target.value;
    if (k === 'cardNumber') v = v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    if (k === 'cvv') v = v.replace(/\D/g, '').slice(0, 4);
    if (k === 'expiry') v = v.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d{1,2})/, '$1/$2');
    setForm((f) => ({ ...f, [k]: v }));
  };

  const validate = () => {
    const e = {};
    ['nombre', 'apellidos', 'email', 'telefono', 'calle', 'ciudad', 'estado', 'cp', 'cardName'].forEach((k) => {
      if (!form[k].trim()) e[k] = 'Campo requerido';
    });
    if (form.email && !/.+@.+\..+/.test(form.email)) e.email = 'Correo no válido';
    if (form.cardNumber.replace(/\s/g, '').length !== 16) e.cardNumber = 'Número de tarjeta inválido';
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) e.expiry = 'MM/AA';
    if (form.cvv.length < 3) e.cvv = 'CVV inválido';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setConfirmed(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmed) {
    return (
      <div className="container flex flex-col items-center justify-center gap-6 py-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary/15 text-secondary"><CheckCircle2 className="h-11 w-11" /></div>
        <div>
          <h1 className="font-heading text-3xl font-extrabold text-primary">¡Pedido confirmado!</h1>
          <p className="mt-2 max-w-md text-muted-foreground">Gracias por tu compra. Hemos enviado la confirmación a tu correo. Tu número de pedido es:</p>
        </div>
        <span className="rounded-md border border-border bg-card px-5 py-2 font-heading text-lg font-bold tracking-wide text-primary">{orderId}</span>
        <p className="text-sm text-muted-foreground">Total pagado: <strong className="text-foreground">{formatPrice(total)}</strong></p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary-dark"><Link href="/tienda">Seguir comprando <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          <Button asChild variant="outline"><Link href="/">Volver al inicio</Link></Button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container flex flex-col items-center justify-center gap-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted"><ShoppingCart className="h-7 w-7 text-muted-foreground" /></div>
        <div><p className="font-heading text-lg font-semibold">Tu carrito está vacío</p><p className="text-sm text-muted-foreground">Agrega productos antes de finalizar la compra.</p></div>
        <Button asChild className="bg-primary text-primary-foreground hover:bg-primary-dark"><Link href="/tienda">Ir a la tienda</Link></Button>
      </div>
    );
  }

  const field = (k, label, props = {}) => (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={k}>{label}</Label>
      <Input id={k} value={form[k]} onChange={set(k)} aria-invalid={!!errors[k]} className={errors[k] ? 'border-destructive' : ''} {...props} />
      {errors[k] ? <span className="text-xs text-destructive">{errors[k]}</span> : null}
    </div>
  );

  return (
    <div className="container py-8">
      <h1 className="mb-6 font-heading text-3xl font-bold">Finalizar compra</h1>
      <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Shipping */}
          <section className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold"><Truck className="h-5 w-5 text-primary" /> Datos de envío</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {field('nombre', 'Nombre')}
              {field('apellidos', 'Apellidos')}
              {field('email', 'Correo electrónico', { type: 'email' })}
              {field('telefono', 'Teléfono', { type: 'tel' })}
              <div className="sm:col-span-2">{field('calle', 'Calle y número')}</div>
              {field('ciudad', 'Ciudad')}
              {field('estado', 'Estado')}
              {field('cp', 'Código postal')}
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold"><CreditCard className="h-5 w-5 text-primary" /> Datos de pago</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">{field('cardName', 'Nombre en la tarjeta')}</div>
              <div className="sm:col-span-2">{field('cardNumber', 'Número de tarjeta', { placeholder: '0000 0000 0000 0000', inputMode: 'numeric' })}</div>
              {field('expiry', 'Vencimiento (MM/AA)', { placeholder: 'MM/AA', inputMode: 'numeric' })}
              {field('cvv', 'CVV', { placeholder: '123', inputMode: 'numeric' })}
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground"><Lock className="h-3.5 w-3.5" /> Tus datos están protegidos con cifrado seguro.</p>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-1">
          <div className="sticky top-28 rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 font-heading text-lg font-semibold">Resumen del pedido</h2>
            <ul className="flex max-h-72 flex-col gap-3 overflow-y-auto">
              {cartItems.map(({ product, qty }) => (
                <li key={product.slug} className="flex items-center gap-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                    <Image src={product.image} alt={product.name} fill sizes="56px" className="object-cover" />
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">{qty}</span>
                  </div>
                  <span className="line-clamp-2 flex-1 text-sm">{product.name}</span>
                  <span className="text-sm font-medium">{formatPrice(product.price * qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Envío</span><span>{shipping === 0 ? <span className="font-medium text-secondary">Gratis</span> : formatPrice(shipping)}</span></div>
              <div className="flex justify-between border-t border-border pt-2 font-heading text-lg font-bold"><span>Total</span><span className="text-primary">{formatPrice(total)}</span></div>
            </div>
            <Button type="submit" size="lg" className="mt-5 w-full bg-secondary text-secondary-foreground hover:bg-secondary-dark"><Lock className="mr-2 h-4 w-4" /> Pagar {formatPrice(total)}</Button>
          </div>
        </aside>
      </form>
    </div>
  );
}
