'use client';

import { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';
import { useI18n } from '../context/I18nContext';

const translations = {
  fr: {
    title: 'Cookies',
    description:
      'Nous utilisons des cookies pour améliorer votre expérience et analyser le trafic. En continuant, vous acceptez notre politique de confidentialité.',
    accept: 'Accepter',
    customize: 'Personnaliser',
    necessary: 'Nécessaires',
    analytics: 'Analytiques',
    marketing: 'Marketing',
    necessaryDesc: 'Cookies essentiels pour le fonctionnement du site',
    analyticsDesc: 'Cookies pour analyser le trafic',
    marketingDesc: 'Cookies pour le marketing personnalisé',
    save: 'Enregistrer',
    reject: 'Refuser',
    back: 'Retour',
  },
  en: {
    title: 'Cookies',
    description:
      'We use cookies to improve your experience and analyze traffic. By continuing, you accept our privacy policy.',
    accept: 'Accept',
    customize: 'Customize',
    necessary: 'Necessary',
    analytics: 'Analytics',
    marketing: 'Marketing',
    necessaryDesc: 'Essential cookies for site functionality',
    analyticsDesc: 'Cookies for traffic analysis',
    marketingDesc: 'Cookies for personalized marketing',
    save: 'Save',
    reject: 'Reject',
    back: 'Back',
  },
};

export default function CookieConsent() {
  const { locale } = useI18n();
  const [show, setShow] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShow(true);
    }
  }, []);

  const notifyConsentChange = () => {
    window.dispatchEvent(new Event('ads-cookie-consent'));
  };

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    localStorage.setItem(
      'cookie-preferences',
      JSON.stringify({ necessary: true, analytics: true, marketing: true })
    );
    setShow(false);
    setShowCustomize(false);
    notifyConsentChange();
  };

  const handleSave = () => {
    localStorage.setItem('cookie-consent', 'customized');
    localStorage.setItem('cookie-preferences', JSON.stringify(preferences));
    setShow(false);
    setShowCustomize(false);
    notifyConsentChange();
  };

  const handleReject = () => {
    localStorage.setItem('cookie-consent', 'rejected');
    localStorage.setItem(
      'cookie-preferences',
      JSON.stringify({ necessary: true, analytics: false, marketing: false })
    );
    setPreferences({ necessary: true, analytics: false, marketing: false });
    setShow(false);
    setShowCustomize(false);
    notifyConsentChange();
  };

  const t = translations[locale];

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-zinc-900/95 backdrop-blur-[14px] border-t border-zinc-200 dark:border-zinc-800 shadow-[0_-8px_40px_rgba(0,0,0,0.08)]">
      {!showCustomize ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3 flex-1">
              <Cookie className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">{t.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">{t.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setShowCustomize(true)}
                className="flex-1 sm:flex-none px-5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all duration-400"
              >
                {t.customize}
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className="home-btn-gradient flex-1 sm:flex-none px-6 py-2.5 text-sm font-semibold text-white rounded-xl transition-all duration-400"
              >
                {t.accept}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-4">
            <Cookie className="w-6 h-6 text-blue-600" />
            <h3 className="font-semibold text-lg text-zinc-900 dark:text-white">{t.title}</h3>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-start gap-3 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <input
                type="checkbox"
                id="necessary"
                checked={preferences.necessary}
                disabled
                className="mt-1 w-4 h-4 text-blue-600 rounded cursor-not-allowed"
              />
              <div className="flex-1">
                <label htmlFor="necessary" className="font-medium text-zinc-900 dark:text-white">
                  {t.necessary}
                </label>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1">{t.necessaryDesc}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <input
                type="checkbox"
                id="analytics"
                checked={preferences.analytics}
                onChange={(e) =>
                  setPreferences({ ...preferences, analytics: e.target.checked })
                }
                className="mt-1 w-4 h-4 text-blue-600 rounded cursor-pointer"
              />
              <div className="flex-1">
                <label htmlFor="analytics" className="font-medium text-zinc-900 dark:text-white">
                  {t.analytics}
                </label>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1">{t.analyticsDesc}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
              <input
                type="checkbox"
                id="marketing"
                checked={preferences.marketing}
                onChange={(e) =>
                  setPreferences({ ...preferences, marketing: e.target.checked })
                }
                className="mt-1 w-4 h-4 text-blue-600 rounded cursor-pointer"
              />
              <div className="flex-1">
                <label htmlFor="marketing" className="font-medium text-zinc-900 dark:text-white">
                  {t.marketing}
                </label>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1">{t.marketingDesc}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowCustomize(false)}
              className="px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-all duration-400"
            >
              {t.back}
            </button>
            <button
              type="button"
              onClick={handleReject}
              className="px-5 py-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-600 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-400"
            >
              {t.reject}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="home-btn-gradient px-6 py-2 text-sm font-semibold text-white rounded-xl transition-all duration-400"
            >
              {t.save}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
