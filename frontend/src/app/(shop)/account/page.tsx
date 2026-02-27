'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Save } from 'lucide-react';
import { Container } from '@/components/layout';
import { Breadcrumbs } from '@/components/layout';
import { Button, Input, Card, CardHeader, CardContent, Separator } from '@/components/ui';
import { LoadingSpinner } from '@/components/shared';
import { useAuth } from '@/hooks';
import { authService } from '@/services';

interface ProfileForm {
  firstName: string;
  lastName: string;
  email: string;
}

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const [form, setForm] = useState<ProfileForm>({
    firstName: '',
    lastName: '',
    email: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login?redirect=/account');
    }
  }, [authLoading, isAuthenticated, router]);

  // Populate form with user data
  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      });
    }
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(false);

    try {
      await authService.updateProfile({
        firstName: form.firstName,
        lastName: form.lastName,
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : 'A aparut o eroare la salvarea profilului'
      );
    } finally {
      setIsSaving(false);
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

  if (!isAuthenticated || !user) {
    return null;
  }

  const breadcrumbs = [
    { label: 'Acasa', href: '/' },
    { label: 'Contul meu' },
  ];

  return (
    <Container className="py-8">
      <Breadcrumbs items={breadcrumbs} />

      <h1 className="mt-6 text-3xl font-bold text-slate-900">
        Contul meu
      </h1>

      <div className="mt-8 max-w-2xl">
        {/* Profile info */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#2563EB] text-white font-bold text-lg">
                {user.firstName.charAt(0)}{user.lastName.charAt(0)}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {user.firstName} {user.lastName}
                </h2>
                <p className="text-sm text-slate-500">{user.email}</p>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <Separator className="mb-6" />

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Prenume"
                  value={form.firstName}
                  onChange={(e) => setForm((prev) => ({ ...prev, firstName: e.target.value }))}
                  placeholder="Prenumele tau"
                />
                <Input
                  label="Nume"
                  value={form.lastName}
                  onChange={(e) => setForm((prev) => ({ ...prev, lastName: e.target.value }))}
                  placeholder="Numele tau"
                />
              </div>

              <Input
                label="Email"
                type="email"
                value={form.email}
                disabled
                placeholder="Adresa de email"
              />
              <p className="text-xs text-slate-400 -mt-2">
                Adresa de email nu poate fi modificata
              </p>

              {saveError && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                  <p className="text-sm text-red-700">{saveError}</p>
                </div>
              )}

              {saveSuccess && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                  <p className="text-sm text-green-700">Profilul a fost actualizat cu succes!</p>
                </div>
              )}

              <div className="pt-2">
                <Button type="submit" isLoading={isSaving}>
                  <Save className="h-4 w-4" />
                  Salveaza modificarile
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </Container>
  );
}
