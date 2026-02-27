'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/*  Context                                                           */
/* ------------------------------------------------------------------ */

interface TabsContextValue {
  activeTab: string;
  setActiveTab: (value: string) => void;
}

const TabsContext = React.createContext<TabsContextValue | undefined>(
  undefined,
);

function useTabsContext() {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error('Tab components must be used within <Tabs />');
  return ctx;
}

/* ------------------------------------------------------------------ */
/*  Tabs (root)                                                       */
/* ------------------------------------------------------------------ */

export interface TabsProps {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

function Tabs({
  defaultValue,
  value,
  onValueChange,
  children,
  className,
}: TabsProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const activeTab = value ?? internal;

  const setActiveTab = React.useCallback(
    (v: string) => {
      if (!value) setInternal(v);
      onValueChange?.(v);
    },
    [value, onValueChange],
  );

  const ctx = React.useMemo(
    () => ({ activeTab, setActiveTab }),
    [activeTab, setActiveTab],
  );

  return (
    <TabsContext.Provider value={ctx}>
      <div className={cn('w-full', className)}>{children}</div>
    </TabsContext.Provider>
  );
}
Tabs.displayName = 'Tabs';

/* ------------------------------------------------------------------ */
/*  TabList                                                           */
/* ------------------------------------------------------------------ */

export interface TabListProps extends React.HTMLAttributes<HTMLDivElement> {}

function TabList({ className, ...props }: TabListProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-1 border-b border-slate-200',
        className,
      )}
      role="tablist"
      {...props}
    />
  );
}
TabList.displayName = 'TabList';

/* ------------------------------------------------------------------ */
/*  Tab                                                               */
/* ------------------------------------------------------------------ */

export interface TabProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  value: string;
}

function Tab({ value, className, children, ...props }: TabProps) {
  const { activeTab, setActiveTab } = useTabsContext();
  const isActive = activeTab === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      tabIndex={isActive ? 0 : -1}
      onClick={() => setActiveTab(value)}
      className={cn(
        '-mb-px px-4 py-2.5 text-sm font-medium transition-colors',
        'border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/20',
        isActive
          ? 'border-[#2563EB] text-[#2563EB]'
          : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
Tab.displayName = 'Tab';

/* ------------------------------------------------------------------ */
/*  TabPanel                                                          */
/* ------------------------------------------------------------------ */

export interface TabPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

function TabPanel({ value, className, children, ...props }: TabPanelProps) {
  const { activeTab } = useTabsContext();

  if (activeTab !== value) return null;

  return (
    <div
      role="tabpanel"
      tabIndex={0}
      className={cn('mt-4 focus-visible:outline-none', className)}
      {...props}
    >
      {children}
    </div>
  );
}
TabPanel.displayName = 'TabPanel';

export { Tabs, TabList, Tab, TabPanel };
