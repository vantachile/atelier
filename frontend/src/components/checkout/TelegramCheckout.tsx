import { useEffect, useState, type FormEvent } from 'react';
import { useCartStore } from '../../lib/store/cartStore';

export function TelegramCheckout() {
  const items = useCartStore((s) => s.items);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;
  if (!items.length) return <p>Your cart is empty.</p>;
  const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = ['Hello, I would like to place an order:',
      ...items.map((i) => `${i.product.name}, size ${i.size} x${i.quantity}: $${i.product.price * i.quantity}`),
      `Total: $${total}`, `Name: ${f.get('name')}`, `Note: ${f.get('note') || '-'}`].join('\n');
    window.location.assign(`https://t.me/vantachile?text=${encodeURIComponent(text)}`);
  };

  return (
    <form onSubmit={send} className="flex flex-col gap-6 max-w-xl">
      {items.map((i) => (
        <p key={i.id} className="flex justify-between gap-4 border-b border-linen pb-3">
          <span>{i.product.name}, {i.size} x{i.quantity}</span><span>${i.product.price * i.quantity}</span>
        </p>
      ))}
      <p className="font-display text-2xl">Total: ${total}</p>
      <input name="name" required placeholder="Name" className="border-b border-linen bg-transparent py-3" />
      <textarea name="note" placeholder="Address or note" className="border-b border-linen bg-transparent py-3" />
      <button className="bg-noir text-white py-4 uppercase tracking-widest text-xs">Order on Telegram</button>
    </form>
  );
}
