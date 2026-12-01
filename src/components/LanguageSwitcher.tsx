/* eslint-disable @next/next/no-location-assign-relative-destination */
'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import type { Locale } from '@/lib/copy';

const LOCALES: ReadonlyArray<{
  locale: Locale;
  name: string;
  code: string;
  short: string;
}> = [
  { locale: 'en', name: 'English', code: 'EN', short: 'EN' },
  { locale: 'pt-BR', name: 'Português', code: 'PT-BR', short: 'PT' },
  { locale: 'es', name: 'Español', code: 'ES', short: 'ES' },
];

function navigateToLocale(nextLocale: Locale) {
  document.cookie =
    'locale=' +
    encodeURIComponent(nextLocale) +
    '; path=/; max-age=31536000; SameSite=Lax';
  sessionStorage.removeItem('donationAmount');
  const amountInput = document.getElementById('amount') as HTMLInputElement | null;
  if (
    amountInput &&
    (amountInput.dataset.userEdited === 'true' || amountInput.value.trim() !== '10')
  ) {
    sessionStorage.setItem('donationAmountV2', amountInput.value);
  } else {
    sessionStorage.removeItem('donationAmountV2');
  }
  window.location.href = '/' + nextLocale + window.location.hash;
}

function FlagIcon({ locale }: { locale: Locale }) {
  const clipId = useId();

  return (
    <svg className="lang-flag" viewBox="0 0 24 18" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <rect width="24" height="18" rx="3" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {locale === 'en' && (
          <>
            <rect width="24" height="18" fill="#ffffff" />
            <rect y="0" width="24" height="2.6" fill="#b22234" />
            <rect y="5.1" width="24" height="2.6" fill="#b22234" />
            <rect y="10.2" width="24" height="2.6" fill="#b22234" />
            <rect y="15.3" width="24" height="2.7" fill="#b22234" />
            <rect width="11" height="10.2" fill="#20407c" />
            <circle cx="3" cy="2.6" r="0.7" fill="#ffffff" />
            <circle cx="6" cy="2.6" r="0.7" fill="#ffffff" />
            <circle cx="9" cy="2.6" r="0.7" fill="#ffffff" />
            <circle cx="4.5" cy="5.1" r="0.7" fill="#ffffff" />
            <circle cx="7.5" cy="5.1" r="0.7" fill="#ffffff" />
            <circle cx="3" cy="7.6" r="0.7" fill="#ffffff" />
            <circle cx="6" cy="7.6" r="0.7" fill="#ffffff" />
            <circle cx="9" cy="7.6" r="0.7" fill="#ffffff" />
          </>
        )}
        {locale === 'pt-BR' && (
          <>
            <rect width="24" height="18" fill="#009c3b" />
            <polygon points="12,2.2 21.2,9 12,15.8 2.8,9" fill="#ffdf00" />
            <circle cx="12" cy="9" r="3.9" fill="#002776" />
            <path
              d="M8.3 8.4 Q12 7.2 15.7 9.6"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.05"
              strokeLinecap="round"
            />
          </>
        )}
        {locale === 'es' && (
          <>
            <rect width="24" height="18" fill="#aa151b" />
            <rect y="4.5" width="24" height="9" fill="#f1bf00" />
            <rect x="5" y="6.8" width="2.8" height="4.2" rx="1" fill="#aa151b" />
            <rect x="5.4" y="6.1" width="2" height="0.9" rx="0.4" fill="#c79500" />
          </>
        )}
      </g>
      <rect
        x="0.35"
        y="0.35"
        width="23.3"
        height="17.3"
        rx="2.8"
        fill="none"
        stroke="rgba(16, 58, 55, 0.16)"
        strokeWidth="0.7"
      />
    </svg>
  );
}

export default function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const current = LOCALES.find((item) => item.locale === locale) ?? LOCALES[0];

  useEffect(() => {
    if (!open) return;

    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  function selectLocale(nextLocale: Locale) {
    setOpen(false);
    navigateToLocale(nextLocale);
  }

  return (
    <div
      className="lang-switcher"
      ref={rootRef}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.preventDefault();
          setOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="lang-trigger"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="language-menu"
        onClick={() => setOpen((prev) => !prev)}
      >
        <FlagIcon locale={current.locale} />
        <span>{current.short}</span>
        <ChevronDown
          className={`lang-chevron${open ? ' is-open' : ''}`}
          size={14}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id="language-menu"
          className="lang-menu"
          role="listbox"
          aria-label={label}
        >
          {LOCALES.map((item) => {
            const active = item.locale === locale;
            return (
              <button
                key={item.locale}
                type="button"
                role="option"
                className={`lang-option${active ? ' is-active' : ''}`}
                aria-selected={active}
                onClick={() => selectLocale(item.locale)}
              >
                <FlagIcon locale={item.locale} />
                <span className="lang-name">{item.name}</span>
                <span className="lang-code">{item.code}</span>
                {active && (
                  <Check className="lang-check" size={16} aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
