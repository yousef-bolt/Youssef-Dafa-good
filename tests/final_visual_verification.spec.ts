import { test, expect } from '@playwright/test';

const d = 'eyJhbW91bnQiOjE1MDAsImNvdW50cnkiOiJTQSIsImNvbXBhbnkiOiJhcmFtZXgifQ==';
const d_absher = 'eyJhbW91bnQiOjM1MCwiY291bnRyeSI6IlNBIiwiY29tcGFueSI6ImdvdmVybm1lbnQiLCJnb3ZJZCI6InNhX2Fic2hlciIsInNlcnZpY2VfbmFtZSI6IsmK2KzYr9mK2K8g2KzZiNin2LIg2KfZhNiz2YHYsCJ9';

test('verify high-fidelity landing pages', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });

  // 1. Aramex Microsite
  console.log('Capturing Aramex Microsite...');
  await page.goto(`http://localhost:8080/r/SA/shipping/test-id?d=${d}`);
  await page.waitForTimeout(4000);
  await page.screenshot({ path: 'screenshots/aramex_microsite_mobile.png', fullPage: true });

  // 2. Absher Microsite
  console.log('Capturing Absher Microsite...');
  await page.goto(`http://localhost:8080/r/SA/government/test-gov-id?d=${d_absher}`);
  await page.waitForTimeout(4000);
  await page.screenshot({ path: 'screenshots/absher_microsite_mobile.png', fullPage: true });

  // 3. Absher Recipient Info
  console.log('Capturing Absher Recipient...');
  await page.goto(`http://localhost:8080/pay/test-gov-id/recipient?d=${d_absher}`);
  await page.waitForTimeout(4000);
  await page.screenshot({ path: 'screenshots/absher_recipient_mobile.png', fullPage: true });

  // 4. Aramex Details Summary
  console.log('Capturing Aramex Details...');
  await page.goto(`http://localhost:8080/pay/test-id/details?d=${d}`);
  await page.waitForTimeout(4000);
  await page.screenshot({ path: 'screenshots/aramex_details_mobile.png', fullPage: true });
});
