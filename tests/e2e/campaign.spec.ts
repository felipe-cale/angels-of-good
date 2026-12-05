import { test, expect, type Page } from '@playwright/test';
import jsQR from 'jsqr';

async function decodePixQrAtSize(page: Page, px: number): Promise<string | null> {
  const rgba = await page.evaluate(async (size) => {
    const svg = document.querySelector('.pix-qr-svg') as SVGSVGElement | null;
    if (!svg) return null;
    const color = getComputedStyle(svg).color;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', String(size));
    clone.setAttribute('height', String(size));
    clone.style.color = color;
    const xml = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    try {
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('SVG rasterize error'));
        img.src = url;
      });
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, 0, 0, size, size);
      return Array.from(ctx.getImageData(0, 0, size, size).data);
    } finally {
      URL.revokeObjectURL(url);
    }
  }, px);
  if (!rgba) return null;
  const decoded = jsQR(Uint8ClampedArray.from(rgba), px, px);
  return decoded ? decoded.data : null;
}

test('defaults to English and blocks checkout', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/en/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Christmas');
  await expect(page.locator('#amount')).toHaveValue('10');
  await expect(page.getByRole('button', { name: /Donate with Nicky/ })).toBeDisabled();
});

test('language preference and amount survive navigation', async ({ page }) => {
  await page.goto('/en');
  await page.locator('#amount').fill('75');
  await page.getByRole('button', { name: 'Language' }).click();
  await page.getByRole('option', { name: /Português/i }).click();
  await expect(page).toHaveURL(/pt-BR/);
  await expect(page.locator('#amount')).toHaveValue('75');
  await page.goto('/');
  await expect(page).toHaveURL(/pt-BR/);
  await page.getByRole('button', { name: 'Idioma' }).click();
  await page.getByRole('option', { name: /Español/i }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Navidad');
});

test('brand assets and Instagram links are available', async ({ page, request }) => {
  await page.goto('/en');
  await expect(page.locator('footer a[href*="instagram.com"]')).toBeVisible();
  const isMobile = page.viewportSize()!.width <= 860;
  const headerSocial = page.locator(
    isMobile ? 'header .mobile-social-link' : 'header .header-social-link'
  );
  await expect(headerSocial).toHaveCount(2);
  await expect(headerSocial.nth(0)).toHaveAttribute('href', /instagram\.com/);
  await expect(headerSocial.nth(0)).toHaveAttribute('target', '_blank');
  expect((await headerSocial.nth(0).textContent())?.trim()).toBe('');
  await expect(headerSocial.nth(1)).toHaveAttribute(
    'href',
    'https://www.facebook.com/projetocompartilharsorrisos/'
  );
  await expect(headerSocial.nth(1)).toHaveAttribute('target', '_blank');
  expect((await headerSocial.nth(1).textContent())?.trim()).toBe('');
  const igSvgBox = await headerSocial.nth(0).locator('svg').boundingBox();
  const fbSvgBox = await headerSocial.nth(1).locator('svg').boundingBox();
  expect(igSvgBox).not.toBeNull();
  expect(fbSvgBox).not.toBeNull();
  expect(Math.round(fbSvgBox!.width)).toBe(Math.round(igSvgBox!.width));
  expect(Math.round(fbSvgBox!.height)).toBe(Math.round(igSvgBox!.height));
  await expect(page.locator('footer a[href*="facebook.com"] svg')).toBeVisible();
  expect((await request.get('/favicon.ico')).status()).toBe(200);
  await expect(page.locator('iframe[src*="instagram.com"]')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('localized artwork and mobile section navigation', async ({ page }) => {
  await page.goto('/en');
  await expect(page.locator('.brand-logo')).toHaveAttribute('src', /logo-en/);
  await page.getByRole('button', { name: 'Language' }).click();
  await page.getByRole('option', { name: /Português/i }).click();
  await expect(page).toHaveURL(/pt-BR/);
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.brand-logo')).toHaveAttribute('src', /logo-pt/);
  if (page.viewportSize()!.width <= 800) {
    await page.getByRole('button', { name: 'Menu de navegação' }).click();
    await expect(page.locator('#mobile-navigation')).toBeVisible();
    await page.locator('#mobile-navigation a[href="#moments"]').click();
    await expect(page.locator('#mobile-navigation')).toBeHidden();
  }
  await page.getByRole('button', { name: 'Idioma' }).click();
  await page.getByRole('option', { name: /Español/i }).click();
  await expect(page).toHaveURL(/\/es/);
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.brand-logo')).toHaveAttribute('src', /logo-en/);
});

test('amount field has a unified focus indicator', async ({ page }) => {
  await page.goto('/en');
  await page.locator('#amount').focus();
  await expect(page.locator('.amount-row')).toHaveCSS('outline-style', 'solid');
  await expect(page.locator('#amount')).toHaveCSS('outline-style', 'none');
});

test('snowfall has no control, stops offscreen and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/en');
  await expect(page.locator('.hero img[src*="logo-"]')).toHaveCount(0);
  await expect(page.locator('.motion-toggle')).toHaveCount(0);
  await expect(page.locator('.snowfall')).toHaveAttribute('data-motion', 'running');
  const flake = page.locator('.snow-lane').first();
  const initial = await flake.evaluate((e) => getComputedStyle(e).transform);
  await expect.poll(() => flake.evaluate((e) => getComputedStyle(e).transform)).not.toBe(initial);
  await page.locator('#give').scrollIntoViewIfNeeded();
  await expect(page.locator('.snowfall')).toHaveAttribute('data-motion', 'paused');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(flake).toHaveCSS('animation-name', 'none');
});

test('pt-BR defaults to Crypto tab and supports Pix QR/Copy-Paste while en/es stay crypto-only', async ({
  page,
}) => {
  await page.goto('/en');
  await expect(page.locator('[role="tab"]')).toHaveCount(0);

  await page.goto('/es');
  await expect(page.locator('[role="tab"]')).toHaveCount(0);

  await page.goto('/pt-BR');
  await expect(page.locator('#amount')).toHaveValue('10');
  const cryptoTab = page.getByRole('tab', { name: 'Cripto' });
  const pixTab = page.getByRole('tab', { name: 'Pix' });
  await expect(cryptoTab).toHaveAttribute('aria-selected', 'true');
  await expect(pixTab).toHaveAttribute('aria-selected', 'false');
  const nickyBtn = page.getByRole('button', { name: /Doar com Nicky/ });
  await expect(nickyBtn).toBeDisabled();
  await expect(nickyBtn).toHaveAttribute('lang', 'pt-BR');
  await expect(nickyBtn).toHaveAttribute('data-receiver-nick', '0GFV1');
  await expect(nickyBtn).toHaveCSS('background-color', 'rgb(18, 18, 18)');
  await expect(nickyBtn).toHaveCSS('color', 'rgb(183, 255, 67)');
  const markLoaded = await nickyBtn
    .locator('img')
    .first()
    .evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
  expect(markLoaded).toBe(true);
  const nickyBtnBox = await nickyBtn.boundingBox();
  expect(nickyBtnBox).not.toBeNull();

  await pixTab.click();
  await expect(pixTab).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('.pix-qr-svg')).toHaveCount(0);

  const pixBtn = page.getByRole('button', { name: 'Doar com Pix' });
  const pixBtnBox = await pixBtn.boundingBox();
  expect(pixBtnBox).not.toBeNull();
  expect(Math.round(pixBtnBox!.height)).toBe(Math.round(nickyBtnBox!.height));

  await pixBtn.click();
  await expect(page.locator('.pix-qr-svg')).toBeVisible();
  const qrColor = await page
    .locator('.pix-qr-svg')
    .evaluate((el) => getComputedStyle(el).color);
  const copyBg = await page
    .locator('.pix-copy-btn')
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(qrColor).toBe(copyBg);
  await expect(page.locator('.pix-details')).toContainText('Anjos do Bem · C6 Bank');
  await expect(page.locator('.pix-details')).not.toContainText('Mensagem padrão');
  await expect(page.locator('.pix-recipient-sub')).toHaveText('Danuza de Souza Cardoso');
  await expect(page.locator('.pix-key-row')).toHaveCount(0);
  await expect(page.locator('.pix-code')).toContainText('c365d425-8dc2-45a1-9acf-e5b0c63b6e37');
  await expect(page.locator('.pix-code')).toContainText('Natal Anjos do Bem 2026');
  await expect(page.locator('.pix-code')).toContainText('ANJOS DO BEM');
  await expect(page.locator('.pix-code')).toContainText('540510.00');
  await expect(page.locator('.pix-code')).toContainText('62230519ANJOSDOBEMNATAL2026');

  const expected10 = (await page.locator('.pix-code').textContent())!.trim();
  for (const px of [160, 220, 300]) {
    expect(await decodePixQrAtSize(page, px)).toBe(expected10);
  }

  await page.getByRole('button', { name: 'R$ 50' }).click();
  await expect(page.locator('.pix-qr-svg')).toHaveCount(0);
  await page.getByRole('button', { name: 'Doar com Pix' }).click();
  await expect(page.locator('.pix-code')).toContainText('540550.00');
  const expected50 = (await page.locator('.pix-code').textContent())!.trim();
  for (const px of [160, 220, 300]) {
    expect(await decodePixQrAtSize(page, px)).toBe(expected50);
  }
});

test('clears legacy donationAmount=20 and keeps mobile header menu and right-aligned footer logo inside 360px viewport', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.addInitScript(() => {
    if (!window.sessionStorage.getItem('__legacySeeded')) {
      window.sessionStorage.setItem('donationAmount', '20');
      window.sessionStorage.setItem('__legacySeeded', '1');
    }
  });

  await page.goto('/pt-BR');
  await expect(page.locator('#amount')).toHaveValue('10');
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('donationAmount'))).toBeNull();

  const toggleBox = await page.locator('.menu-toggle').boundingBox();
  expect(toggleBox).not.toBeNull();
  expect(toggleBox!.x).toBeGreaterThanOrEqual(0);
  expect(toggleBox!.x + toggleBox!.width).toBeLessThanOrEqual(360);

  const copyBox = await page.locator('footer').getByText(/©\s*2026/).boundingBox();
  const logoBox = await page.locator('.footer-logo').boundingBox();
  expect(copyBox).not.toBeNull();
  expect(logoBox).not.toBeNull();
  expect(logoBox!.x).toBeGreaterThan(copyBox!.x);
  expect(logoBox!.x + logoBox!.width).toBeLessThanOrEqual(360);
});

test('exposes Open Graph and Twitter card metadata with logo preview images under 300 KB', async ({
  page,
  request,
}) => {
  await page.goto('/pt-BR');
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'pt_BR');
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    'https://www.anjosdobem.sbs/pt-BR'
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    /Anjos do Bem/
  );
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    'content',
    /Zona Oeste do Rio/
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://www.anjosdobem.sbs/images/og-logo-pt.jpg'
  );
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '800');
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '800');
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image'
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    'https://www.anjosdobem.sbs/images/og-logo-pt.jpg'
  );

  await page.goto('/en');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://www.anjosdobem.sbs/images/og-logo-en.jpg'
  );

  for (const path of ['/images/og-logo-pt.jpg', '/images/og-logo-en.jpg']) {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('image/jpeg');
    expect((await res.body()).length).toBeLessThan(300_000);
  }
});

test('actions archive renders all 8 localized Instagram links in order without overflow', async ({
  page,
}) => {
  const expectedUrls = [
    'https://www.instagram.com/stories/highlights/18029428231735848/',
    'https://www.instagram.com/stories/highlights/17963033099671536/',
    'https://www.instagram.com/stories/highlights/18025922164677918/',
    'https://www.instagram.com/stories/highlights/18042042103529362/',
    'https://www.instagram.com/stories/highlights/18326277640190972/',
    'https://www.instagram.com/stories/highlights/18053847358954109/',
    'https://www.instagram.com/stories/highlights/18055915535540183/',
    'https://www.instagram.com/p/DQhYkhhifuOROvxkGVwLmExUSO-hMKq8MbKroU0/',
  ];
  const expectedLabels = {
    '/pt-BR': [
      'Natal 2022',
      'Páscoa 2023',
      'Dia das Crianças 2023',
      'Natal 2023',
      'Páscoa 2024',
      'Páscoa 2025',
      'Dia das Crianças 2025',
      'Dia das Crianças 2026',
    ],
    '/en': [
      'Christmas 2022',
      'Easter 2023',
      'Children’s Day 2023',
      'Christmas 2023',
      'Easter 2024',
      'Easter 2025',
      'Children’s Day 2025',
      'Children’s Day 2026',
    ],
    '/es': [
      'Navidad 2022',
      'Pascua 2023',
      'Día del Niño 2023',
      'Navidad 2023',
      'Pascua 2024',
      'Pascua 2025',
      'Día del Niño 2025',
      'Día del Niño 2026',
    ],
  } as const;

  for (const [route, labels] of Object.entries(expectedLabels)) {
    await page.goto(route);
    const links = page.locator('#about .action-archive-link');
    await expect(links).toHaveCount(8);
    for (let i = 0; i < 8; i++) {
      const link = links.nth(i);
      await expect(link).toHaveAttribute('href', expectedUrls[i]);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toContainText(labels[i]);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true
    );
  }
});

test('supporters section after FAQ shows localized heading and clickable AI Vikings and Nicky links', async ({
  page,
}) => {
  const headings = {
    '/pt-BR': 'Apoio',
    '/en': 'Supported by',
    '/es': 'Apoyo',
  } as const;

  for (const [route, heading] of Object.entries(headings)) {
    await page.goto(route);
    const section = page.locator('#faq + #supporters');
    await expect(section).toBeVisible();
    await expect(section.getByRole('heading', { level: 2 })).toHaveText(heading);

    const rows = section.locator('.supporter-row');
    await expect(rows).toHaveCount(2);

    const aivikings = rows.nth(0);
    await expect(aivikings).toHaveAttribute('href', 'https://aivikings.ai/');
    await expect(aivikings).toHaveAttribute('target', '_blank');
    await expect(aivikings).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(aivikings).toContainText('AiVikings.ai');

    const nicky = rows.nth(1);
    await expect(nicky).toHaveAttribute('href', 'https://nicky.me/');
    await expect(nicky).toHaveAttribute('target', '_blank');
    await expect(nicky).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(nicky).toContainText('Nicky');

    const loaded = await section
      .locator('img.supporter-logo')
      .evaluateAll((imgs: HTMLImageElement[]) => imgs.every((img) => img.complete && img.naturalWidth > 0));
    expect(loaded).toBe(true);

    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true
    );
  }
});

test('root detects Accept-Language when no locale cookie is set and still honors explicit cookie', async ({
  request,
}) => {
  const cases: Array<{ headers: Record<string, string>; expected: string }> = [
    { headers: { 'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8' }, expected: '/pt-BR' },
    { headers: { 'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8' }, expected: '/es' },
    { headers: { 'Accept-Language': 'fr-FR,fr;q=0.9' }, expected: '/en' },
    {
      headers: { 'Accept-Language': 'pt-BR,pt;q=0.9', Cookie: 'locale=en' },
      expected: '/en',
    },
  ];

  for (const c of cases) {
    const res = await request.get('/', { maxRedirects: 0, headers: c.headers });
    expect(res.status()).toBe(307);
    expect(res.headers()['location']).toBe(c.expected);
  }
});

test('Nicky crypto button localizes Donate action and cycles 0GFV1 connected assets respecting reduced motion', async ({
  page,
}) => {
  await page.route(
    'https://api-public.pay.nicky.me/api/public/Payment/get-payment-data*',
    async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          userAssetConnections: [
            { id: 'ETH.USDC', assetTicker: 'USDC', assetName: 'USD Coin' },
            { id: 'MATIC.USDC', assetTicker: 'USDC', assetName: 'USD Coin (Polygon)' },
            { id: 'ETH.USDT', assetTicker: 'USDT', assetName: 'Tether' },
            { id: 'BSC.BNB', assetTicker: 'BNB', assetName: 'BNB' },
            { id: 'ETH.ETH', assetTicker: 'ETH', assetName: 'Ether' },
            { id: 'MATIC.POL', assetTicker: 'POL', assetName: 'Polygon' },
          ],
        }),
      });
    }
  );

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/pt-BR');
  const ptBtn = page.locator('button.nicky-crypto-button');
  await expect(ptBtn).toHaveAttribute('lang', 'pt-BR');
  await expect(ptBtn).toContainText('Doar com Nicky');
  await expect(ptBtn.locator('.nicky-crypto-button__asset-slot')).toBeVisible();
  await expect(ptBtn).toHaveAttribute(
    'aria-label',
    'Doar com Nicky. Ativos conectados: USD Coin, Tether, BNB, Ether, Polygon'
  );
  await expect(ptBtn.locator('.nicky-crypto-button__asset')).toHaveAttribute('src', /usdc\.svg/, {
    timeout: 5000,
  });

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es');
  const esBtn = page.locator('button.nicky-crypto-button');
  await expect(esBtn).toHaveAttribute('lang', 'es');
  await expect(esBtn).toContainText('Donar con Nicky');
  await expect(esBtn.locator('.nicky-crypto-button__asset-slot')).toBeVisible();
  await expect(esBtn.locator('.nicky-crypto-button__cycle-mark')).toBeVisible();
  await expect(esBtn.locator('.nicky-crypto-button__asset')).toHaveCount(0);
});
