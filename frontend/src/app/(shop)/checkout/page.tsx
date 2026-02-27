'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, CreditCard, ClipboardCheck, ChevronRight, ChevronLeft } from 'lucide-react';
import { Container } from '@/components/layout';
import { Breadcrumbs } from '@/components/layout';
import { Button, Input, Card, CardHeader, CardContent, Separator } from '@/components/ui';
import { LoadingSpinner, PriceDisplay } from '@/components/shared';
import { useAuth, useCart } from '@/hooks';
import { orderService } from '@/services';
import { formatCurrency } from '@/lib/format';

const STEPS = [
  { id: 1, label: 'Livrare', icon: MapPin },
  { id: 2, label: 'Plata', icon: CreditCard },
  { id: 3, label: 'Sumar', icon: ClipboardCheck },
];

interface ShippingForm {
  street: string;
  city: string;
  county: string;
  postalCode: string;
  phone: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { items, totalItems, totalPrice, clearCart } = useCart();

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [shipping, setShipping] = useState<ShippingForm>({
    street: '',
    city: '',
    county: '',
    postalCode: '',
    phone: '',
  });
  const [shippingErrors, setShippingErrors] = useState<Partial<ShippingForm>>({});

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login?redirect=/checkout');
    }
  }, [authLoading, isAuthenticated, router]);

  // Redirect to cart if empty
  useEffect(() => {
    if (!authLoading && isAuthenticated && items.length === 0) {
      router.push('/cart');
    }
  }, [authLoading, isAuthenticated, items.length, router]);

  const validateShipping = (): boolean => {
    const errors: Partial<ShippingForm> = {};
    if (!shipping.street.trim()) errors.street = 'Strada este obligatorie';
    if (!shipping.city.trim()) errors.city = 'Orasul este obligatoriu';
    if (!shipping.county.trim()) errors.county = 'Judetul este obligatoriu';
    if (!shipping.postalCode.trim()) errors.postalCode = 'Codul postal este obligatoriu';
    if (!shipping.phone.trim()) errors.phone = 'Numarul de telefon este obligatoriu';
    setShippingErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (!validateShipping()) return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, 3));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const shippingAddress = `${shipping.street}, ${shipping.city}, ${shipping.county}, ${shipping.postalCode}, Tel: ${shipping.phone}`;
      const order = await orderService.createOrder({
        shippingAddress,
        paymentMethod,
      });
      clearCart();
      router.push(`/checkout/success?orderId=${order.id}`);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'A aparut o eroare la plasarea comenzii'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateShipping = (field: keyof ShippingForm, value: string) => {
    setShipping((prev) => ({ ...prev, [field]: value }));
    if (shippingErrors[field]) {
      setShippingErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (authLoading) {
    return (
      <Container className="py-8">
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </Container>
    );
  }

  if (!isAuthenticated || items.length === 0) {
    return null;
  }

  const breadcrumbs = [
    { label: 'Acasa', href: '/' },
    { label: 'Cos', href: '/cart' },
    { label: 'Finalizare comanda' },
  ];

  return (
    <Container className="py-8">
      <Breadcrumbs items={breadcrumbs} />

      <h1 className="mt-6 text-3xl font-bold text-slate-900">
        Finalizare comanda
      </h1>

      {/* Steps indicator */}
      <div className="mt-8 flex items-center justify-center gap-2">
        {STEPS.map((step, index) => {
          const StepIcon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;

          return (
            <div key={step.id} className="flex items-center">
              <div
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors
                  ${isActive ? 'bg-[#2563EB] text-white' : ''}
                  ${isCompleted ? 'bg-green-100 text-green-700' : ''}
                  ${!isActive && !isCompleted ? 'bg-slate-100 text-slate-500' : ''}
                `}
              >
                <StepIcon className="h-4 w-4" />
                <span className="hidden sm:inline">{step.label}</span>
              </div>
              {index < STEPS.length - 1 && (
                <ChevronRight className="h-4 w-4 mx-1 text-slate-300" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 max-w-2xl mx-auto">
        {/* Step 1: Shipping */}
        {currentStep === 1 && (
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-slate-900">
                Adresa de livrare
              </h2>
              <p className="text-sm text-slate-500">
                Introdu adresa la care doresti sa primesti comanda
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                label="Strada si numarul"
                placeholder="Str. Exemplu nr. 10, bl. A, sc. 1, ap. 5"
                value={shipping.street}
                onChange={(e) => updateShipping('street', e.target.value)}
                error={shippingErrors.street}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Oras"
                  placeholder="Bucuresti"
                  value={shipping.city}
                  onChange={(e) => updateShipping('city', e.target.value)}
                  error={shippingErrors.city}
                />
                <Input
                  label="Judet"
                  placeholder="Bucuresti"
                  value={shipping.county}
                  onChange={(e) => updateShipping('county', e.target.value)}
                  error={shippingErrors.county}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Cod postal"
                  placeholder="010101"
                  value={shipping.postalCode}
                  onChange={(e) => updateShipping('postalCode', e.target.value)}
                  error={shippingErrors.postalCode}
                />
                <Input
                  label="Telefon"
                  placeholder="0712 345 678"
                  type="tel"
                  value={shipping.phone}
                  onChange={(e) => updateShipping('phone', e.target.value)}
                  error={shippingErrors.phone}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Payment */}
        {currentStep === 2 && (
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-slate-900">
                Metoda de plata
              </h2>
              <p className="text-sm text-slate-500">
                Alege cum doresti sa platesti comanda
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <label
                className={`
                  flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors
                  ${paymentMethod === 'card' ? 'border-[#2563EB] bg-blue-50' : 'border-slate-200 hover:border-slate-300'}
                `}
              >
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                  className="h-4 w-4 text-[#2563EB] focus:ring-[#2563EB]"
                />
                <div className="flex items-center gap-3 flex-1">
                  <CreditCard className="h-5 w-5 text-slate-600" />
                  <div>
                    <p className="font-medium text-slate-900">Card bancar</p>
                    <p className="text-sm text-slate-500">Plata online cu cardul</p>
                  </div>
                </div>
              </label>

              <label
                className={`
                  flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors
                  ${paymentMethod === 'cash' ? 'border-[#2563EB] bg-blue-50' : 'border-slate-200 hover:border-slate-300'}
                `}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={() => setPaymentMethod('cash')}
                  className="h-4 w-4 text-[#2563EB] focus:ring-[#2563EB]"
                />
                <div className="flex items-center gap-3 flex-1">
                  <MapPin className="h-5 w-5 text-slate-600" />
                  <div>
                    <p className="font-medium text-slate-900">Ramburs la livrare</p>
                    <p className="text-sm text-slate-500">Platesti cand primesti coletul</p>
                  </div>
                </div>
              </label>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Review */}
        {currentStep === 3 && (
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-slate-900">
                Sumar comanda
              </h2>
              <p className="text-sm text-slate-500">
                Verifica detaliile comenzii tale inainte de plasare
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Shipping summary */}
              <div>
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">
                  Adresa de livrare
                </h3>
                <p className="text-slate-900">
                  {shipping.street}
                </p>
                <p className="text-slate-700">
                  {shipping.city}, {shipping.county}, {shipping.postalCode}
                </p>
                <p className="text-slate-700">Tel: {shipping.phone}</p>
              </div>

              <Separator />

              {/* Payment summary */}
              <div>
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">
                  Metoda de plata
                </h3>
                <p className="text-slate-900">
                  {paymentMethod === 'card' ? 'Card bancar' : 'Ramburs la livrare'}
                </p>
              </div>

              <Separator />

              {/* Items summary */}
              <div>
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">
                  Produse ({totalItems})
                </h3>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-sm text-slate-500">{item.quantity}x</span>
                        <span className="text-sm text-slate-900 truncate">
                          {item.product.name}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-slate-900 flex-shrink-0 ml-4">
                        {formatCurrency(item.quantity * item.product.price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="text-slate-900">{formatCurrency(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Livrare</span>
                  <span className="text-green-600 font-medium">Gratuita</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-slate-900">Total</span>
                  <span className="text-slate-900">{formatCurrency(totalPrice)}</span>
                </div>
              </div>

              {submitError && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                  <p className="text-sm text-red-700">{submitError}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Navigation buttons */}
        <div className="mt-8 flex items-center justify-between">
          {currentStep > 1 ? (
            <Button variant="outline" onClick={handleBack}>
              <ChevronLeft className="h-4 w-4" />
              Inapoi
            </Button>
          ) : (
            <div />
          )}

          {currentStep < 3 ? (
            <Button onClick={handleNext}>
              Continua
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handlePlaceOrder}
              isLoading={isSubmitting}
              size="lg"
            >
              Plaseaza comanda
            </Button>
          )}
        </div>
      </div>
    </Container>
  );
}
