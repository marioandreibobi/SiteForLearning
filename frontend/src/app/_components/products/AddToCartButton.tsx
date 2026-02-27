'use client';

import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui';
import { useCart } from '@/hooks';
import { useToast } from '@/components/ui';

interface AddToCartButtonProps {
  productId: string;
  stock: number;
  quantity?: number;
  className?: string;
}

export default function AddToCartButton({
  productId,
  stock,
  quantity = 1,
  className,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const { addToast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const disabled = stock === 0;

  async function handleAddToCart() {
    if (disabled) return;

    setIsAdding(true);
    try {
      await addItem(productId, quantity);
      addToast('Produsul a fost adaugat in cos', 'success');
    } catch {
      addToast('Nu s-a putut adauga produsul in cos', 'error');
    } finally {
      setIsAdding(false);
    }
  }

  return (
    <Button
      onClick={handleAddToCart}
      isLoading={isAdding}
      disabled={disabled}
      className={className}
    >
      <ShoppingCart className="h-4 w-4" />
      {disabled ? 'Indisponibil' : 'Adauga in cos'}
    </Button>
  );
}
