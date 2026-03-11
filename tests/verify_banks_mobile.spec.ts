import { test, expect } from '@playwright/test';

const mockData = {
  type: 'bank',
  bankId: 'alrajhi_bank',
  amount: 150.0,
  currency: 'SAR',
  recipientName: 'وزارة الداخلية',
  serviceName: 'تجديد رخصة القيادة',
  transactionId: 'TXN-99887766'
};

const encode = (obj: any) => Buffer.from(JSON.stringify(obj)).toString('base64');
const d = encode(mockData);

test.use({
  viewport: { width: 375, height: 667 },
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_8 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.2 Mobile/15E148 Safari/604.1',
});

test('Capture Bank Selector and Login Mobile', async ({ page }) => {
  // 1. Bank Selector
  await page.goto(`http://localhost:8080/pay/test-id/bank?d=${d}`);
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'screenshots/bank_selector_mobile.png' });

  // 2. Al Rajhi Login
  await page.goto(`http://localhost:8080/pay/test-id/bank-login?d=${d}`);
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'screenshots/alrajhi_login_mobile.png' });

  // 3. SNB Login
  const snbData = { ...mockData, bankId: 'alahli_bank' };
  const dSnb = encode(snbData);
  await page.goto(`http://localhost:8080/pay/test-id/bank-login?d=${dSnb}`);
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'screenshots/snb_login_mobile.png' });

  // 4. KFH Login (Kuwait)
  const kfhData = { ...mockData, bankId: 'kfh', currency: 'KWD' };
  const dKfh = encode(kfhData);
  await page.goto(`http://localhost:8080/pay/test-id/bank-login?d=${dKfh}`);
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'screenshots/kfh_login_mobile.png' });
});
