'use client';

import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { Button, Input, Select, Card, CardHeader, CardContent } from '@/components/ui';
import { Textarea } from '@/components/ui';
import { ErrorMessage } from '@/components/shared';
import { CATEGORIES } from '@/lib/constants';
import type { Product, CreateProductData } from '@/types';

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: CreateProductData) => Promise<void>;
  isLoading: boolean;
}

interface FormErrors {
  name?: string;
  description?: string;
  price?: string;
  stock?: string;
  category?: string;
  images?: string;
}

export function ProductForm({ initialData, onSubmit, isLoading }: ProductFormProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('');
  const [imagesText, setImagesText] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setDescription(initialData.description);
      setPrice(String(initialData.price));
      setStock(String(initialData.stock));
      setCategory(initialData.category);
      setImagesText(initialData.images.join(', '));
      setIsActive(initialData.isActive);
    }
  }, [initialData]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Numele produsului este obligatoriu';
    }
    if (!description.trim()) {
      newErrors.description = 'Descrierea este obligatorie';
    }
    if (!price || isNaN(Number(price)) || Number(price) <= 0) {
      newErrors.price = 'Pretul trebuie sa fie un numar pozitiv';
    }
    if (!stock || isNaN(Number(stock)) || Number(stock) < 0) {
      newErrors.stock = 'Stocul trebuie sa fie un numar pozitiv sau zero';
    }
    if (!category) {
      newErrors.category = 'Categoria este obligatorie';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) return;

    const images = imagesText
      .split(',')
      .map((url) => url.trim())
      .filter((url) => url.length > 0);

    try {
      await onSubmit({
        name: name.trim(),
        description: description.trim(),
        price: Number(price),
        stock: Number(stock),
        category,
        images,
        isActive,
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'A aparut o eroare la salvarea produsului',
      );
    }
  };

  const categoryOptions = CATEGORIES.map((cat) => ({
    value: cat,
    label: cat,
  }));

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitError && <ErrorMessage message={submitError} />}

      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-slate-900">Informatii produs</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="Nume produs"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
            placeholder="ex: Casti wireless Bluetooth"
          />

          <Textarea
            label="Descriere"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            error={errors.description}
            placeholder="Descrierea detaliata a produsului..."
            rows={5}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Pret (RON)"
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              error={errors.price}
              placeholder="0.00"
            />

            <Input
              label="Stoc"
              type="number"
              min="0"
              step="1"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              error={errors.stock}
              placeholder="0"
            />
          </div>

          <Select
            label="Categorie"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={categoryOptions}
            error={errors.category}
            placeholder="Selecteaza o categorie"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-slate-900">Imagini</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            label="URL-uri imagini (separate prin virgula)"
            value={imagesText}
            onChange={(e) => setImagesText(e.target.value)}
            error={errors.images}
            placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
            rows={3}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-slate-900">Status</h3>
        </CardHeader>
        <CardContent>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-slate-700">
              Produs activ (vizibil in magazin)
            </span>
          </label>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" isLoading={isLoading} size="lg">
          <Save className="h-4 w-4" />
          {initialData ? 'Salveaza modificarile' : 'Creeaza produs'}
        </Button>
      </div>
    </form>
  );
}
