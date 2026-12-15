import type { Page } from "@playwright/test";

/**
 * Navigates to `url` and waits until Nuxt has hydrated the page, i.e. until it
 * reacts to user input.
 *
 * Don't use `waitUntil: "networkidle"` for this: Nuxt's dev server keeps an
 * event stream open, so the network never goes idle.
 */
export async function gotoHydrated(page: Page, url: string) {
  await page.goto(url);
  await page.waitForFunction(() => {
    const nuxtWindow = window as { useNuxtApp?: () => { isHydrating?: boolean } };
    return nuxtWindow.useNuxtApp?.().isHydrating === false;
  });
}
