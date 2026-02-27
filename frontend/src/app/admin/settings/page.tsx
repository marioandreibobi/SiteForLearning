'use client';

import React from 'react';
import { Settings, Bell, Plug } from 'lucide-react';
import { Card, CardHeader, CardContent } from '@/components/ui';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Setari Magazin</h1>
        <p className="mt-1 text-sm text-slate-500">
          Configureaza setarile magazinului tau
        </p>
      </div>

      {/* Settings Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
                <Settings className="h-5 w-5 text-[#2563EB]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Setari Generale
                </h2>
                <p className="text-sm text-slate-500">
                  Configureaza informatii de baza
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Numele magazinului</p>
                    <p className="text-sm text-slate-500">TechShop</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Moneda</p>
                    <p className="text-sm text-slate-500">RON (Leu romanesc)</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Limba</p>
                    <p className="text-sm text-slate-500">Romana</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
                <Bell className="h-5 w-5 text-[#2563EB]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Notificari
                </h2>
                <p className="text-sm text-slate-500">
                  Gestioneaza notificarile email
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Comanda noua</p>
                    <p className="text-sm text-slate-500">
                      Primeste email la fiecare comanda noua
                    </p>
                  </div>
                  <div className="h-6 w-11 rounded-full bg-[#2563EB] relative cursor-pointer">
                    <div className="absolute right-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform" />
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Stoc scazut</p>
                    <p className="text-sm text-slate-500">
                      Notificare cand stocul scade sub 5
                    </p>
                  </div>
                  <div className="h-6 w-11 rounded-full bg-[#2563EB] relative cursor-pointer">
                    <div className="absolute right-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform" />
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Inregistrare noua</p>
                    <p className="text-sm text-slate-500">
                      Notificare cand un utilizator se inregistreaza
                    </p>
                  </div>
                  <div className="h-6 w-11 rounded-full bg-slate-200 relative cursor-pointer">
                    <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integrations */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
                <Plug className="h-5 w-5 text-[#2563EB]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Integrari
                </h2>
                <p className="text-sm text-slate-500">
                  Conecteaza servicii externe
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 p-4 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                  <span className="text-lg font-bold text-slate-400">S</span>
                </div>
                <p className="text-sm font-medium text-slate-900">Stripe</p>
                <p className="mt-1 text-xs text-slate-500">Procesare plati</p>
                <p className="mt-2 text-xs font-medium text-slate-400">In curand</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                  <span className="text-lg font-bold text-slate-400">M</span>
                </div>
                <p className="text-sm font-medium text-slate-900">Mailchimp</p>
                <p className="mt-1 text-xs text-slate-500">Email marketing</p>
                <p className="mt-2 text-xs font-medium text-slate-400">In curand</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                  <span className="text-lg font-bold text-slate-400">G</span>
                </div>
                <p className="text-sm font-medium text-slate-900">Google Analytics</p>
                <p className="mt-1 text-xs text-slate-500">Analiza trafic</p>
                <p className="mt-2 text-xs font-medium text-slate-400">In curand</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
