'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Share2,
  Gift,
  Menu,
  X,
  MapPin,
  Sparkles,
  ShieldCheck,
  Plus,
  Copy,
  Check,
} from 'lucide-react';
import { copy, type Locale } from '@/lib/copy';
import { checkoutUrl, parseAmount, presets } from '@/lib/donation';
import { PIX_CONFIG, buildPixPayload, formatBrl } from '@/lib/pix';
import { brandFor } from '@/lib/brand';
import InstagramIcon from './InstagramIcon';
import FacebookIcon from './FacebookIcon';
import ChristmasSnowfall from './ChristmasSnowfall';
import RioPostcardMap from './RioPostcardMap';
import PixQrCode from './PixQrCode';
import LanguageSwitcher from './LanguageSwitcher';

const INSTAGRAM_URL =
  'https://www.instagram.com/p/DQhYkhhifuOROvxkGVwLmExUSO-hMKq8MbKroU0/';
const FACEBOOK_URL = 'https://www.facebook.com/projetocompartilharsorrisos/';
const ACTION_ARCHIVE_URLS = [
  'https://www.instagram.com/stories/highlights/18029428231735848/',
  'https://www.instagram.com/stories/highlights/17963033099671536/',
  'https://www.instagram.com/stories/highlights/18025922164677918/',
  'https://www.instagram.com/stories/highlights/18042042103529362/',
  'https://www.instagram.com/stories/highlights/18326277640190972/',
  'https://www.instagram.com/stories/highlights/18053847358954109/',
  'https://www.instagram.com/stories/highlights/18055915535540183/',
  INSTAGRAM_URL,
] as const;

const SUPPORTERS = [
  {
    name: 'AiVikings.ai',
    domain: '',
    href: 'https://aivikings.ai/',
    logo: '/images/aivikings-logo.png',
    width: 413,
    height: 413,
    logoClass: 'supporter-logo-mark',
  },
  {
    name: 'Nicky',
    domain: 'nicky.me',
    href: 'https://nicky.me/',
    logo: '/images/nicky-logo.svg',
    width: 296,
    height: 117,
    logoClass: 'supporter-logo-wordmark',
  },
] as const;

export default function Campaign({
  locale,
  t,
}: {
  locale: Locale;
  t: (typeof copy)[Locale];
}) {
  const brand = brandFor(locale);
  const isPt = locale === 'pt-BR';
  const currencyLabel = isPt ? 'BRL' : 'USD';
  const currencyPrefix = isPt ? 'R$' : '$';
  const presetLabel = (n: number) => (isPt ? `R$ ${n}` : `USD ${n}`);

  const [menuOpen, setMenuOpen] = useState(false);
  const [amount, setAmount] = useState('10');
  const [amountEdited, setAmountEdited] = useState(false);
  const [error, setError] = useState(false);
  const [notice, setNotice] = useState('');
  const [payMethod, setPayMethod] = useState<'pix' | 'crypto'>('crypto');
  const [pixCents, setPixCents] = useState<number | null>(null);
  const [pixCopied, setPixCopied] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    sessionStorage.removeItem('donationAmount');
    const saved = sessionStorage.getItem('donationAmountV2');
    document.documentElement.lang = locale;
    if (saved) {
      const timer = window.setTimeout(() => {
        sessionStorage.removeItem('donationAmountV2');
        setAmount(saved);
        setAmountEdited(true);
      }, 0);
      return () => window.clearTimeout(timer);
    }
  }, [locale]);

  const recipient = process.env.NEXT_PUBLIC_NICKY_RECIPIENT_ID || '0GFV1';
  const enabled = process.env.NEXT_PUBLIC_DONATIONS_ENABLED === 'true';
  const allowReference = process.env.NEXT_PUBLIC_ALLOW_REFERENCE_TEST === 'true';
  const settlementAsset = isPt ? 'BRL' : 'USD';
  const available = !!checkoutUrl(2000, recipient, enabled, allowReference, settlementAsset);
  const activeMethod = isPt ? payMethod : 'crypto';
  const pixPayload = isPt && pixCents !== null ? buildPixPayload(pixCents) : null;

  function updateAmount(next: string) {
    setAmount(next);
    setAmountEdited(true);
    setError(false);
    setPixCents(null);
    setPixCopied(false);
  }

  function switchPayMethod(next: 'pix' | 'crypto') {
    setPayMethod(next);
    setError(false);
    setPixCopied(false);
  }

  function go() {
    const cents = parseAmount(amount, locale);
    if (!cents) {
      setError(true);
      return;
    }
    const url = checkoutUrl(cents, recipient, enabled, allowReference, settlementAsset);
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  }

  function generatePix() {
    const cents = parseAmount(amount, locale);
    if (!cents) {
      setError(true);
      setPixCents(null);
      return;
    }
    setError(false);
    setPixCents(cents);
    setPixCopied(false);
  }

  async function copyPixCode(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setPixCopied(true);
    } catch {
      setPixCopied(false);
    }
  }

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Anjos do Bem', url: location.href });
      } else {
        await navigator.clipboard.writeText(location.href);
        setNotice(t.copied);
      }
    } catch {
      setNotice(t.shareFail);
    }
  }

  const galleryItems = [
    {
      src: '/images/playful-care.webp',
      width: 677,
      height: 1200,
      label: t.galleryGroup,
      posClass: 'pos-playful',
    },
    {
      src: '/images/celebration.webp',
      width: 1200,
      height: 1600,
      label: t.galleryVolunteers,
      posClass: 'pos-celebration',
    },
    {
      src: '/images/community-day.webp',
      width: 900,
      height: 1200,
      label: t.galleryStreet,
      posClass: 'pos-community',
    },
  ];

  const journeySteps = [
    { num: '01', title: t.step1Title, body: t.step1Body },
    { num: '02', title: t.step2Title, body: t.step2Body },
    { num: '03', title: t.step3Title, body: t.step3Body },
  ];

  const milestones = [
    { year: t.milestone1Year, text: t.milestone1Text },
    { year: t.milestone2Year, text: t.milestone2Text },
    { year: t.milestone3Year, text: t.milestone3Text },
  ];

  const faqs = [
    [t.q1, t.a1],
    [t.q2, t.a2],
    [t.q3, t.a3],
    [t.q4, t.a4],
  ] as const;

  return (
    <>
      <a className="skip-link" href="#top">
        {t.skipToContent}
      </a>

      <header className="header">
        <a className="brand" href="#top" aria-label={brand.name}>
          <Image
            className="brand-logo"
            src={brand.logo}
            alt=""
            width={65}
            height={65}
            priority
          />
          <span>
            {brand.name}
            <small>{brand.subtitle}</small>
          </span>
        </a>

        <nav aria-label={t.menu}>
          <a href="#moments">{t.navMoments}</a>
          <a href="#place">{t.navPlace}</a>
          <a href="#about">{t.navAbout}</a>
          <a href="#faq">{t.navFaq}</a>
          <div className="header-social">
            <a
              className="header-social-link"
              aria-label="Instagram · Danuza Souza"
              title="Instagram"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon />
            </a>
            <a
              className="header-social-link"
              aria-label={t.trustVerifyFacebook}
              title="Facebook"
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FacebookIcon />
            </a>
          </div>
        </nav>

        <div className="head-right">
          <a
            className="mobile-social-link"
            aria-label="Instagram · Danuza Souza"
            title="Instagram"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
          </a>
          <a
            className="mobile-social-link"
            aria-label={t.trustVerifyFacebook}
            title="Facebook"
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FacebookIcon />
          </a>

          <LanguageSwitcher locale={locale} label={t.lang} />

          <button
            ref={menuToggleRef}
            type="button"
            className="menu-toggle"
            aria-label={t.menu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X size={21} aria-hidden="true" />
            ) : (
              <Menu size={21} aria-hidden="true" />
            )}
          </button>

          <a className="header-cta" href="#give">
            {t.navGive} <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      <nav
        id="mobile-navigation"
        className="mobile-navigation"
        hidden={!menuOpen}
        aria-label={t.menu}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setMenuOpen(false);
            menuToggleRef.current?.focus();
          }
        }}
      >
        {[
          ['#moments', t.navMoments],
          ['#place', t.navPlace],
          ['#about', t.navAbout],
          ['#faq', t.navFaq],
          ['#give', t.navGive],
        ].map(([href, label]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            {label}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        ))}
      </nav>

      <main id="top" tabIndex={-1}>
        <section className="hero">
          <ChristmasSnowfall />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                <span>{t.heroTitle}</span>
              </p>
              <h1>{t.heroLead}</h1>
              <p className="hero-intro">{t.intro}</p>
              <div className="actions">
                <a className="button gold" href="#give">
                  <span>{t.action}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a className="hero-secondary" href="#moments">
                  <span>{t.discover}</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
              <ul className="hero-trust" aria-label={t.placeEyebrow}>
                <li>
                  <MapPin size={15} aria-hidden="true" />
                  <span>{t.heroTrustPlace}</span>
                </li>
                <li>
                  <Gift size={15} aria-hidden="true" />
                  <span>{t.heroTrustSince}</span>
                </li>
              </ul>
            </div>

            <div className="hero-visual">
              <figure className="hero-collage">
                <div className="hero-collage-stage">
                  <svg
                    className="hero-star hero-star-top"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z"
                      fill="currentColor"
                    />
                  </svg>
                  <svg
                    className="hero-star hero-star-side"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z"
                      fill="currentColor"
                    />
                  </svg>
                  <div className="hero-photo-primary">
                    <Image
                      src="/images/hero-care.webp"
                      alt={t.heroPhotoAlt}
                      width={900}
                      height={1200}
                      sizes="(max-width: 860px) 92vw, 38vw"
                      priority
                    />
                  </div>
                  <div className="hero-photo-secondary">
                    <Image
                      src="/images/gifts.webp"
                      alt={t.heroAccentAlt}
                      width={1200}
                      height={1600}
                      sizes="(max-width: 860px) 44vw, 18vw"
                      priority
                    />
                  </div>
                </div>
                <figcaption className="hero-caption">{t.caption}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="moments" className="moments">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">{t.momentsEyebrow}</p>
                <h2>{t.moments}</h2>
              </div>
              <p className="section-lead">{t.momentsBody}</p>
            </div>

            <div className="gallery">
              {galleryItems.map((photo) => (
                <figure className="photo-print" key={photo.src}>
                  <div className="photo-print-frame">
                    <Image
                      className={photo.posClass}
                      src={photo.src}
                      alt={photo.label}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 860px) 100vw, 33vw"
                      loading="eager"
                    />
                  </div>
                  <figcaption>{photo.label}</figcaption>
                </figure>
              ))}
            </div>

            <div className="moments-action">
              <p className="gallery-caption">{t.momentsClose}</p>
              <a className="button gold" href="#give">
                <span>{t.action}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="place" className="place">
          <div className="wrap place-grid">
            <RioPostcardMap
              label={t.placeMapLabel}
              badge={t.placeBadge}
              regionTitle={t.mapRegionTitle}
              regionSub={t.mapRegionSub}
              cityLabel={t.mapCityLabel}
              oceanLabel={t.mapOceanLabel}
            />

            <div className="place-copy">
              <p className="eyebrow">{t.placeEyebrow}</p>
              <h2>{t.placeTitle}</h2>
              <p className="place-body">{t.placeBody}</p>

              <ol className="journey-steps">
                {journeySteps.map((step) => (
                  <li key={step.num}>
                    <span className="step-num" aria-hidden="true">
                      {step.num}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="wrap about-grid">
            <div className="about-copy">
              <p className="eyebrow">{t.aboutEyebrow}</p>
              <h2>{t.aboutTitle}</h2>
              <p className="about-prose">{t.about}</p>

              <div className="rule">
                <h3>
                  <Gift size={20} aria-hidden="true" />
                  <span>{t.where}</span>
                </h3>
                <p>{t.whereBody}</p>
              </div>

              <ul className="about-milestones">
                {milestones.map((m) => (
                  <li key={m.year}>
                    <strong>{m.year}</strong>
                    <span>{m.text}</span>
                  </li>
                ))}
              </ul>

              <div className="actions-archive">
                <h3>
                  <InstagramIcon />
                  <span>{t.actionsTitle}</span>
                </h3>
                <p className="actions-archive-sub">{t.actionsSubtitle}</p>
                <ul className="actions-archive-grid">
                  {ACTION_ARCHIVE_URLS.map((href, index) => (
                    <li key={href}>
                      <a
                        className="action-archive-link"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <InstagramIcon />
                        <span>{t.actionLinks[index]}</span>
                        <span className="action-archive-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="about-media">
              <figure className="team-photo photo-print">
                <div className="team-photo-frame">
                  <Image
                    src="/images/community.webp"
                    alt={t.teamCaption}
                    width={1600}
                    height={1200}
                    sizes="(max-width: 860px) 100vw, 48vw"
                    loading="eager"
                  />
                </div>
                <div className="card-meta-row">
                  <span className="card-meta-pill">
                    <MapPin size={13} aria-hidden="true" />
                    <span>{t.placeBadge}</span>
                  </span>
                </div>
                <figcaption>{t.teamCaption}</figcaption>
              </figure>

              <figure className="toys-photo photo-print">
                <div className="toys-photo-frame">
                  <Image
                    src="/images/toys.webp"
                    alt={t.toysCaption}
                    width={1600}
                    height={720}
                    sizes="(max-width: 860px) 100vw, 48vw"
                    loading="eager"
                  />
                </div>
                <figcaption>{t.toysCaption}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="give" className="give">
          <div className="give-sparkles" aria-hidden="true">
            <span className="give-sparkle s1">✦</span>
            <span className="give-sparkle s2">❄</span>
            <span className="give-sparkle s3">✦</span>
            <span className="give-sparkle s4">❄</span>
          </div>

          <div className="wrap give-grid">
            <div className="give-info">
              <p className="eyebrow eyebrow-gold">{t.year}</p>
              <h2>{t.donate}</h2>
              <p className="give-body">{t.donateBody}</p>

              <div className="trust-card">
                <div className="trust-card-head">
                  <Image
                    className="trust-logo"
                    src={brand.logo}
                    alt=""
                    width={44}
                    height={44}
                    loading="eager"
                  />
                  <div>
                    <strong>{brand.name}</strong>
                    <span>{brand.subtitle}</span>
                  </div>
                </div>

                <dl className="trust-list">
                  <div>
                    <dt>{t.trustOrgLabel}</dt>
                    <dd>{t.trustOrgValue}</dd>
                  </div>
                  <div>
                    <dt>{t.trustUseLabel}</dt>
                    <dd>{t.trustUseValue}</dd>
                  </div>
                  <div>
                    <dt>{t.trustPayLabel}</dt>
                    <dd>{t.trustPayValue}</dd>
                  </div>
                  <div>
                    <dt>{t.trustVerifyLabel}</dt>
                    <dd className="trust-verify-links">
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.trustVerifyInstagram} ↗
                      </a>
                      <a
                        href={FACEBOOK_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.trustVerifyFacebook} ↗
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="donation">
              {isPt && (
                <div
                  className="pay-tabs"
                  role="tablist"
                  aria-label={t.payTabsLabel}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                      e.preventDefault();
                      switchPayMethod(payMethod === 'crypto' ? 'pix' : 'crypto');
                    }
                  }}
                >
                  <button
                    type="button"
                    role="tab"
                    id="tab-crypto"
                    aria-selected={payMethod === 'crypto'}
                    aria-controls="panel-donation"
                    onClick={() => switchPayMethod('crypto')}
                  >
                    <Image
                      className="pay-tab-icon"
                      src="/images/bitcoin-icon.svg"
                      alt=""
                      width={20}
                      height={20}
                      loading="eager"
                    />
                    <span>{t.tabCrypto}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="tab-pix"
                    aria-selected={payMethod === 'pix'}
                    aria-controls="panel-donation"
                    onClick={() => switchPayMethod('pix')}
                  >
                    <Image
                      className="pay-tab-icon"
                      src="/images/pix-icon.svg"
                      alt=""
                      width={20}
                      height={20}
                      loading="eager"
                    />
                    <span>{t.tabPix}</span>
                  </button>
                </div>
              )}

              <div
                id="panel-donation"
                role={isPt ? 'tabpanel' : undefined}
                aria-labelledby={
                  isPt ? (payMethod === 'pix' ? 'tab-pix' : 'tab-crypto') : undefined
                }
              >
                {activeMethod === 'crypto' &&
                  available &&
                  recipient.toUpperCase() === 'NS66C' && (
                    <p className="test-notice" role="status">
                      {t.testNotice}
                    </p>
                  )}

                {activeMethod === 'crypto' && !available && (
                  <p className="unavailable-notice" role="status">
                    {t.disabled}
                  </p>
                )}

                <div className="presets" role="group" aria-label={currencyLabel}>
                  <span className="sr">{currencyLabel}</span>
                  {presets.map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => updateAmount(String(n))}
                      aria-pressed={amount === String(n)}
                    >
                      {presetLabel(n)}
                    </button>
                  ))}
                </div>

                <label htmlFor="amount">{t.other}</label>
                <div className="amount-row">
                  <span aria-hidden="true">{currencyPrefix}</span>
                  <input
                    id="amount"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => updateAmount(e.target.value)}
                    data-user-edited={amountEdited ? 'true' : undefined}
                    aria-invalid={error}
                    aria-describedby={error ? 'amount-error' : undefined}
                  />
                </div>

                {error && (
                  <p id="amount-error" role="alert">
                    {t.error}
                  </p>
                )}

                {activeMethod === 'pix' ? (
                  <>
                    <button
                      type="button"
                      className="button gold donate-button"
                      onClick={generatePix}
                    >
                      <span>{t.pixCta}</span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </button>

                    {pixPayload && pixCents !== null && (
                      <div className="pix-result" role="region" aria-live="polite">
                        <div className="pix-result-head">
                          <strong>{t.pixTitle}</strong>
                          <span className="pix-amount-badge">{formatBrl(pixCents)}</span>
                        </div>

                        <div className="pix-qr-box">
                          <PixQrCode
                            payload={pixPayload}
                            label={`${t.pixQrAlt} ${formatBrl(pixCents)}`}
                          />
                        </div>

                        <dl className="pix-details">
                          <div>
                            <dt>{t.pixRecipientLabel}</dt>
                            <dd>
                              Anjos do Bem · {PIX_CONFIG.bank}
                              <span className="pix-recipient-sub">
                                {PIX_CONFIG.accountHolder}
                              </span>
                            </dd>
                          </div>
                        </dl>

                        <div className="pix-code-block">
                          <span className="pix-field-label">{t.pixCodeLabel}</span>
                          <code className="pix-code">{pixPayload}</code>
                          <button
                            type="button"
                            className="pix-copy-btn"
                            onClick={() => copyPixCode(pixPayload)}
                          >
                            {pixCopied ? (
                              <Check size={16} aria-hidden="true" />
                            ) : (
                              <Copy size={16} aria-hidden="true" />
                            )}
                            <span>{pixCopied ? t.pixCodeCopied : t.pixCopyCode}</span>
                          </button>
                        </div>
                      </div>
                    )}

                    <p className="checkout-reassurance">
                      <ShieldCheck size={15} aria-hidden="true" />
                      <span>{t.pixReassurance}</span>
                    </p>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="nicky-crypto-button nicky-crypto-button--dark nicky-crypto-button--48 nicky-crypto-button--container"
                      lang={locale}
                      dir="ltr"
                      onClick={go}
                      disabled={!available}
                    >
                      <Image
                        className="nicky-crypto-button__mark"
                        src="/images/nicky-n-mark.png"
                        alt=""
                        width={20}
                        height={20}
                        loading="eager"
                      />
                      <span className="nicky-crypto-button__label">{t.continue}</span>
                    </button>

                    <p className="checkout-reassurance">
                      <ShieldCheck size={15} aria-hidden="true" />
                      <span>{t.checkoutTrustNote}</span>
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="faq wrap">
          <div className="faq-head">
            <p className="eyebrow">{t.faqEyebrow}</p>
            <h2>{t.faq}</h2>
            <p className="faq-intro">{t.faqIntro}</p>
          </div>

          <div className="faq-list">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  <span>{q}</span>
                  <Plus className="faq-icon" size={18} aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="supporters" className="supporters" aria-labelledby="supporters-heading">
          <div className="wrap supporters-grid">
            <div className="supporters-head">
              <h2 id="supporters-heading">{t.supportersTitle}</h2>
              <p className="supporters-body">{t.supportersBody}</p>
            </div>

            <ul className="supporters-list">
              {SUPPORTERS.map((supporter) => (
                <li key={supporter.name}>
                  <a
                    className="supporter-row"
                    href={supporter.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="supporter-logo-slot">
                      <Image
                        className={`supporter-logo ${supporter.logoClass}`}
                        src={supporter.logo}
                        alt=""
                        width={supporter.width}
                        height={supporter.height}
                        loading="eager"
                      />
                    </span>
                    <span className="supporter-meta">
                      <strong className="supporter-name">{supporter.name}</strong>
                      {supporter.domain && (
                        <span className="supporter-domain">{supporter.domain}</span>
                      )}
                    </span>
                    <ArrowUpRight className="supporter-arrow" size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-grid">
          <div className="footer-brand-wrap">
            <a className="footer-brand" href="#top">
              {brand.name}
            </a>
            <p>{t.footer}</p>
          </div>

          <div className="social-links">
            <a
              className="instagram-link"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon />
              <span>Instagram · Danuza Souza</span>
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
              <FacebookIcon />
              <span>{t.social} ↗</span>
            </a>
            <button type="button" onClick={share}>
              <Share2 size={16} aria-hidden="true" />
              <span>{t.share}</span>
            </button>
            <p className="share-status" role="status">
              {notice}
            </p>
            <details>
              <summary>{t.privacy}</summary>
              <p>{t.privacyText}</p>
            </details>
          </div>

          <div className="footer-meta">
            <p className="footer-copy">© 2026 Anjos do Bem</p>
            <Image
              className="footer-logo"
              src={brand.logo}
              alt={brand.name}
              width={120}
              height={120}
              loading="eager"
            />
          </div>
        </div>
      </footer>
    </>
  );
}
