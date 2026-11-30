import React, { useEffect, useState } from 'react';
import { Download, MoreVertical, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'drawer' | 'auth';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'drawer',
}) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } =
    usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    if (!showGuideModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuideModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuideModal]);

  if (isInstalled) {
    return null;
  }

  // Header stays concise: only show when native install prompt is ready or on iOS
  if (variant === 'header' && !isInstallable && !isIOS) {
    return null;
  }

  // Drawer & AuthGate show whenever installable or on mobile browsers (Android/iOS)
  if ((variant === 'drawer' || variant === 'auth') && !isInstallable && !isIOS && !isAndroid) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuideModal(true);
  };

  const buttonClasses =
    variant === 'header'
      ? 'h-11 sm:h-9 inline-flex items-center justify-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 sm:px-3 text-xs font-medium text-teal-800 hover:bg-teal-100 dark:border-teal-800/70 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-900/60 whitespace-nowrap shrink-0'
      : variant === 'auth'
        ? 'min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-teal-200 bg-teal-50 px-4 py-2.5 text-sm font-medium text-teal-800 hover:bg-teal-100 dark:border-teal-800/70 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-900/60'
        : 'w-full min-h-[44px] lg:min-h-[38px] flex items-center justify-between gap-2 rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-800/70 dark:bg-teal-950/60 dark:text-teal-300 dark:hover:bg-teal-900/60';

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        aria-label="Installer l'application sur votre appareil"
        className={buttonClasses}
      >
        {variant === 'drawer' ? (
          <>
            <span className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 shrink-0" />
              <span>Installer sur mobile</span>
            </span>
            <Download className="h-3.5 w-3.5 shrink-0" />
          </>
        ) : (
          <>
            <Download className="h-4 w-4 shrink-0" />
            <span className={variant === 'header' ? 'hidden sm:inline' : ''}>
              Installer l’app
            </span>
          </>
        )}
      </button>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl dark:border-slate-800 dark:bg-slate-900 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300 shrink-0">
                  <Smartphone className="h-5 w-5" />
                </div>
                <div>
                  <h2
                    id="pwa-install-guide-title"
                    className="font-display text-base font-bold text-slate-900 dark:text-slate-100"
                  >
                    Installer Ariary 50/30/20
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Accès rapide depuis votre écran d’accueil
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Fermer les instructions d’installation"
                className="h-11 w-11 -mr-2 -mt-2 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    1
                  </span>
                  <span>
                    Ouvrez cette page dans <strong>Safari</strong>, puis touchez
                    le bouton <strong>Partager</strong>{' '}
                    <Share className="inline h-4 w-4 text-teal-700 dark:text-teal-400 align-text-bottom" />{' '}
                    en bas de l’écran.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    2
                  </span>
                  <span>
                    Faites défiler et sélectionnez{' '}
                    <strong>« Sur l’écran d’accueil »</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    3
                  </span>
                  <span>
                    Touchez <strong>Ajouter</strong> en haut à droite pour créer
                    l’icône sur votre iPhone ou iPad.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    1
                  </span>
                  <span>
                    Ouvrez l’application dans <strong>Chrome</strong> ou{' '}
                    <strong>Edge</strong> sur Android (évitez les navigateurs
                    intégrés comme Facebook ou WhatsApp).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    2
                  </span>
                  <span>
                    Touchez le menu{' '}
                    <MoreVertical className="inline h-4 w-4 text-teal-700 dark:text-teal-400 align-text-bottom" />{' '}
                    en haut à droite de votre navigateur.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
                    3
                  </span>
                  <span>
                    Appuyez sur <strong>« Installer l’application »</strong> ou{' '}
                    <strong>« Ajouter à l’écran d’accueil »</strong>.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full min-h-[44px] rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              Compris
            </button>
          </div>
        </div>
      )}
    </>
  );
};
