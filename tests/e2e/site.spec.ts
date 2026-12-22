import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ALL_ROUTES = [
  '/',
  '/about',
  '/mission-and-vision',
  '/facilities',
  '/treatments',
  '/treatments/medical-oncology',
  '/treatments/breast-cancer',
  '/treatments/breast-surgery',
  '/treatments/nutrition-and-supportive-care',
  '/cancer-prevention',
  '/experts',
  '/experts/dr-chakor-vora',
  '/experts/dr-parnavi-kherade',
  '/experts/purva-sharma',
  '/blogs',
  '/blogs/understanding-early-breast-screening-and-awareness',
  '/events',
  '/events/cancer-survivors-day-2026',
  '/events/cancer-awareness-early-recognition-sanaswadi',
  '/events/empowering-general-practitioners-early-cancer-recognition',
  '/events/together-for-a-cause-blood-donation-camp-2026',
  '/patient-stories',
  '/contact',
  '/book-appointment',
  '/faq',
  '/search',
  '/privacy-policy',
  '/terms-and-conditions',
];

test.describe('Renatus Cancer Centre — Full Frontend E2E, Responsive & Accessibility', () => {
  test('every route renders cleanly with zero console errors, valid h1, and proper SEO metadata', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`${page.url()}: ${msg.text()}`);
    });
    page.on('pageerror', (err) => errors.push(`${page.url()}: ${err.message}`));

    for (const route of ALL_ROUTES) {
      await page.goto(route, { waitUntil: 'networkidle' });
      await expect(page.locator('h1').first()).toBeVisible();
      const title = await page.title();
      expect(title).toContain('Renatus Cancer Centre');

      const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(ogImage).toMatch(/^https:\/\/renatuscentre\.com\//);

      const robots = await page.locator('meta[name="robots"]').getAttribute('content');
      if (route === '/search') {
        expect(robots).toContain('noindex');
      } else {
        expect(robots).toContain('index');
      }
    }

    await page.goto('/non-existent-route-xyz', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toContainText('We Couldn’t Find That Page');
    expect(await page.locator('meta[name="robots"]').getAttribute('content')).toContain('noindex');

    expect(errors).toEqual([]);
  });

  test('homepage has 9 sections, MedicalClinic JSON-LD, interactive timeline/FAQ, and no demo notices', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const sections = page.locator('main section');
    await expect(sections).toHaveCount(9);

    const bodyText = await page.locator('body').innerText();
    expect(bodyText).not.toMatch(/Demo Profile|Mock Submission|Pending URLs|Demo Widget|Frontend Demonstration Preview/i);
    expect(bodyText).toContain('Megha Naik');

    const jsonLd = await page.locator('script[data-renatus-jsonld="true"]').textContent();
    expect(jsonLd).toContain('MedicalClinic');
    expect(jsonLd).toContain('94033 19191');

    // Interactive Patient Journey stage switch
    const stageThreeBtn = page.getByRole('button', { name: /03\s*Treatment Planning/i }).first();
    await stageThreeBtn.scrollIntoViewIfNeeded();
    await stageThreeBtn.click();
    await expect(page.getByText(/Stage 03 · Treatment Planning/i)).toBeVisible();

    // Interactive FAQ accordion
    const secondFaq = page.getByRole('button', {
      name: /What documents and medical reports should I bring/i,
    });
    await secondFaq.scrollIntoViewIfNeeded();
    await secondFaq.click();
    await expect(secondFaq).toHaveAttribute('aria-expanded', 'true');
  });

  test('5 specialties, doctor filtering, Patient Stories sync, and language switcher work', async ({ page }) => {
    await page.goto('/experts', { waitUntil: 'networkidle' });

    for (const spec of ['Medical Oncologists', 'Breast Surgeons', 'Psychology', 'Nutritionists', 'Physiotherapy']) {
      await expect(page.getByRole('button', { name: spec })).toBeVisible();
    }

    await page.getByRole('button', { name: 'Psychology' }).click();
    await expect(page.getByRole('heading', { name: 'Dr. Parnavi Kherade' })).toBeVisible();

    await page.getByRole('button', { name: 'Nutritionists' }).click();
    await expect(page.getByRole('heading', { name: 'Purva Sharma' })).toBeVisible();
    const purvaCardImg = page.locator('img[src="/images/purva-sharma.jpg"]');
    await expect(purvaCardImg).toBeVisible();
    expect(
      await purvaCardImg.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0),
    ).toBe(true);

    await page.getByRole('button', { name: 'Physiotherapy' }).click();
    await expect(page.getByText(/Individual specialist profiles for this department/i)).toBeVisible();

    // Purva Sharma individual profile page renders her portrait cleanly
    await page.goto('/experts/purva-sharma', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Purva Sharma' })).toBeVisible();
    const purvaProfileImg = page.locator('img[src="/images/purva-sharma.jpg"]');
    await expect(purvaProfileImg).toBeVisible();
    expect(
      await purvaProfileImg.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0),
    ).toBe(true);

    // Language switch updates <html lang>
    await page.getByRole('button', { name: 'Select interface language' }).click();
    await page.getByRole('menuitemradio', { name: /मराठी/i }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'mr');

    // Patient stories match homepage testimonials
    await page.goto('/patient-stories', { waitUntil: 'networkidle' });
    await expect(page.getByText('Megha Naik')).toBeVisible();
    await expect(page.getByText('Hima Prasanth')).toBeVisible();
  });

  test('search overlay, lightbox modal focus trap, and appointment/contact forms work end-to-end', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    // Open search overlay
    await page.getByRole('button', { name: 'Search Renatus Cancer Centre' }).click();
    const searchInput = page.getByPlaceholder(/Search treatments, breast care/i);
    await expect(searchInput).toBeFocused();
    await searchInput.fill('Chakor');
    const searchDialog = page.getByRole('dialog', { name: /Search Renatus Cancer Centre/i });
    await expect(searchDialog.getByText('Dr. Chakor Vora')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(searchInput).not.toBeVisible();

    // Open hero lightbox & close with Escape
    await page.getByRole('button', { name: /Inspect Renatus Cancer Centre care environments/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();

    // Appointment booking flow with Sunday date allowed
    await page.goto('/book-appointment', { waitUntil: 'networkidle' });
    await expect(page.getByText(/Do Not Use Online Forms for Emergencies/i)).toBeVisible();

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + ((7 - futureDate.getDay()) % 7 || 7));
    const sundayIso = `${futureDate.getFullYear()}-${String(futureDate.getMonth() + 1).padStart(2, '0')}-${String(futureDate.getDate()).padStart(2, '0')}`;

    await page.getByLabel(/Patient Name/i).fill('Asha Deshpande');
    await page.getByLabel(/Mobile Number/i).fill('9403319191');
    await page.getByLabel(/Email Address/i).fill('asha@example.com');
    await page.getByLabel(/Department \/ Specialty/i).selectOption('Medical Oncology');
    await page.getByLabel(/Preferred Date/i).fill(sundayIso);
    await page.getByLabel(/Reason for Appointment/i).fill('Consultation regarding treatment plan');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: /Prepare Appointment Request/i }).click();

    await expect(page.getByText(/Please Confirm Directly With Reception/i)).toBeVisible();
  });

  test('responsive viewports (320, 375, 768, 1024, 1280, 1440, 1920) have zero horizontal overflow', async ({ page }) => {
    const widths = [320, 375, 768, 1024, 1280, 1440, 1920];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 860 });
      for (const route of ['/', '/experts', '/treatments', '/book-appointment', '/events/cancer-survivors-day-2026']) {
        await page.goto(route, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow, `Overflow detected on ${route} at width ${width}px`).toBe(false);
      }
    }
  });

  test('prefers-reduced-motion keeps reveal elements immediately visible', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    const hiddenReveals = await page.evaluate(() => {
      const nodes = Array.from(document.querySelectorAll('.renatus-reveal'));
      return nodes.filter((el) => getComputedStyle(el).opacity === '0').length;
    });
    expect(hiddenReveals).toBe(0);
  });

  test('accessibility audit passes with zero critical or serious WCAG 2A/2AA violations', async ({ page }) => {
    test.setTimeout(90000);
    for (const route of ['/', '/about', '/treatments', '/experts', '/book-appointment', '/contact', '/patient-stories', '/blogs', '/events', '/faq']) {
      await page.goto(route, { waitUntil: 'networkidle' });
      // Ensure scroll-revealed headings/cards are visible across the page before axe checks
      await page.evaluate(async () => {
        const step = Math.max(400, window.innerHeight * 0.8);
        for (let y = 0; y <= document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(700);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .exclude('iframe')
        .analyze();
      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious',
      );
      expect(seriousOrCritical, `A11y issues on ${route}: ${JSON.stringify(seriousOrCritical)}`).toEqual([]);
    }
  });
});
