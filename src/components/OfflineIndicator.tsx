import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-16 lg:bottom-4 left-3.5 sm:left-4 right-3.5 sm:right-auto z-40 flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-950 shadow-lg dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
      <span>Mode hors ligne — Données en cache affichées</span>
    </div>
  );
};
