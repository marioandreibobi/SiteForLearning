import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Adresa de email invalida'),
  password: z.string().min(1, 'Parola este obligatorie'),
});

export const registerSchema = z
  .object({
    email: z.string().email('Adresa de email invalida'),
    password: z
      .string()
      .min(8, 'Parola trebuie sa aiba minim 8 caractere')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        'Parola trebuie sa contina cel putin o litera mare, o litera mica si o cifra'
      ),
    firstName: z.string().min(2, 'Prenumele trebuie sa aiba minim 2 caractere'),
    lastName: z.string().min(2, 'Numele trebuie sa aiba minim 2 caractere'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Parolele nu coincid',
    path: ['confirmPassword'],
  });

export const productSchema = z.object({
  name: z.string().min(2, 'Numele produsului trebuie sa aiba minim 2 caractere'),
  price: z.number().positive('Pretul trebuie sa fie pozitiv'),
  stock: z
    .number()
    .int('Stocul trebuie sa fie un numar intreg')
    .nonnegative('Stocul nu poate fi negativ'),
  category: z.string().min(1, 'Categoria este obligatorie'),
  description: z.string().optional(),
  images: z.array(z.string()).optional(),
});

export const addressSchema = z.object({
  street: z.string().min(1, 'Strada este obligatorie'),
  city: z.string().min(1, 'Orasul este obligatoriu'),
  county: z.string().min(1, 'Judetul este obligatoriu'),
  postalCode: z.string().min(1, 'Codul postal este obligatoriu'),
  phone: z.string().min(1, 'Numarul de telefon este obligatoriu'),
});

export const checkoutSchema = z.object({
  shippingAddress: z.string().min(5, 'Adresa de livrare trebuie sa aiba minim 5 caractere'),
  paymentMethod: z.string().min(1, 'Metoda de plata este obligatorie'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ProductFormData = z.infer<typeof productSchema>;
export type AddressFormData = z.infer<typeof addressSchema>;
export type CheckoutFormData = z.infer<typeof checkoutSchema>;
