import { test, expect, request } from '@playwright/test';

/**
 * OrangeHRM publishes no public REST API for the demo. These tests only exercise the
 * internal endpoint the web UI itself calls, to check authentication behaviour.
 * UNVERIFIED against the live site at authoring time (see docs/AUTOMATION_STRATEGY.md).
 */
const EMPLOYEES = '/web/index.php/api/v2/pim/employees?limit=5&offset=0';

test.describe('API - session handling', () => {
   test('API-01 @regression unauthenticated request to a protected endpoint is not served data', async ({
    baseURL,
  }) => {
    const anonymous = await request.newContext({ baseURL });
    // Don't follow redirects, so a redirect to the login page isn't mistaken for a 200 API response.
    const response = await anonymous.get(EMPLOYEES, { maxRedirects: 0 });
    const headers = response.headers();
    console.log(
      `API-01 status=${response.status()} content-type=${headers['content-type'] ?? ''} location=${headers['location'] ?? ''}`,
    );
    expect([301, 302, 303, 307, 308, 401, 403]).toContain(response.status());
    await anonymous.dispose();
  });

  test('API-02 @regression authenticated request returns a paged employee list', async ({
    request: authed,
  }) => {
    const response = await authed.get(EMPLOYEES);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.meta).toHaveProperty('total');
  });
});
