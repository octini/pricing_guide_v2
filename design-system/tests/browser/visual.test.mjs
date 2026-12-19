// Visual snapshot tests. Each captures a screenshot through the CDP
// helper (reduced motion emulated, transitions/animations disabled,
// fonts and images settled) and byte-compares it with the baseline in
// tests/browser/snapshots/<name>-<platform>-chrome<major>.png.
// Generate baselines with: npm run test:browser:update
//
// The harness screenshot settle is time-bounded, so lazy below-fold
// images on /design (whose decode may never resolve until scrolled
// near) cannot hang the capture.

export default function register({ test }) {
  test('homepage light snapshot', async (page) => {
    await page.viewport(1280, 900);
    await page.emulate({ colorScheme: 'light', reducedMotion: 'reduce' });
    await page.goto('/');
    await page.screenshot('home-light');
  });

  test('homepage dark snapshot', async (page) => {
    await page.viewport(1280, 900);
    await page.emulate({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await page.goto('/');
    await page.screenshot('home-dark');
  });

  test('homepage mobile light snapshot', async (page) => {
    await page.viewport(360, 800);
    await page.emulate({ colorScheme: 'light', reducedMotion: 'reduce' });
    await page.goto('/');
    await page.screenshot('home-mobile-light');
  });

  test('lab tabs light snapshot', async (page) => {
    await page.viewport(1280, 900);
    await page.emulate({ colorScheme: 'light', reducedMotion: 'reduce' });
    await page.goto('/design');
    await page.screenshot('lab-tabs-light', { selector: '#lab-tabs' });
  });

  test('lab tabs dark snapshot', async (page) => {
    await page.viewport(1280, 900);
    await page.emulate({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await page.goto('/design');
    await page.screenshot('lab-tabs-dark', { selector: '#lab-tabs' });
  });

  test('lab table light snapshot', async (page) => {
    await page.viewport(1280, 900);
    await page.emulate({ colorScheme: 'light', reducedMotion: 'reduce' });
    await page.goto('/design');
    await page.screenshot('lab-table-light', { selector: '#lab-table' });
  });

  test('form template light snapshot', async (page) => {
    await page.viewport(1280, 900);
    await page.emulate({ colorScheme: 'light', reducedMotion: 'reduce' });
    await page.goto('/templates/form');
    await page.screenshot('form-template-light');
  });

  test('form template dark snapshot', async (page) => {
    await page.viewport(1280, 900);
    await page.emulate({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await page.goto('/templates/form');
    await page.screenshot('form-template-dark');
  });
}
