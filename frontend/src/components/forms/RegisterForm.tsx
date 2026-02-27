'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { useAuthContext } from '@/contexts';
import { Input, Button } from '@/components/ui';
import { registerSchema } from '@/lib/validations';
import type { RegisterFormData } from '@/lib/validations';

export function RegisterForm() {
  const { register } = useAuthContext();
  const [formData, setFormData] = useState<RegisterFormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterFormData, string>>>({});
  const [generalError, setGeneralError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof RegisterFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (generalError) {
      setGeneralError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setGeneralError('');

    // Validate
    const result = registerSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof RegisterFormData, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof RegisterFormData;
        if (!fieldErrors[field]) {
          fieldErrors[field] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      await register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'A aparut o eroare la inregistrare';
      setGeneralError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {generalError && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3">
          <p className="text-sm text-red-700">{generalError}</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Prenume"
          name="firstName"
          placeholder="Ion"
          value={formData.firstName}
          onChange={handleChange}
          error={errors.firstName}
          autoComplete="given-name"
        />
        <Input
          label="Nume"
          name="lastName"
          placeholder="Popescu"
          value={formData.lastName}
          onChange={handleChange}
          error={errors.lastName}
          autoComplete="family-name"
        />
      </div>

      <Input
        label="Email"
        name="email"
        type="email"
        placeholder="exemplu@email.com"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        autoComplete="email"
      />

      <div className="relative">
        <Input
          label="Parola"
          name="password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Minim 8 caractere"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="new-password"
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-[34px] text-slate-400 hover:text-slate-600 transition-colors"
          aria-label={showPassword ? 'Ascunde parola' : 'Arata parola'}
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      <div className="relative">
        <Input
          label="Confirma parola"
          name="confirmPassword"
          type={showConfirmPassword ? 'text' : 'password'}
          placeholder="Repeta parola"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />
        <button
          type="button"
          onClick={() => setShowConfirmPassword((prev) => !prev)}
          className="absolute right-3 top-[34px] text-slate-400 hover:text-slate-600 transition-colors"
          aria-label={showConfirmPassword ? 'Ascunde parola' : 'Arata parola'}
        >
          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      <Button
        type="submit"
        isLoading={isLoading}
        className="w-full"
        size="lg"
      >
        Creeaza cont
      </Button>

      <p className="text-center text-sm text-slate-500">
        Ai deja un cont?{' '}
        <Link
          href="/login"
          className="text-[#2563EB] hover:text-blue-700 font-medium transition-colors"
        >
          Conecteaza-te
        </Link>
      </p>
    </form>
  );
}
