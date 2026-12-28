import { expect, test } from "@playwright/test";

const sections = ["home", "about", "projects", "stack", "experience", "contact"];

// Never call the real analytics service from tests: serve an empty script instead.
test.beforeEach(async ({ page }) => {
  await page.route("https://cloud.umami.is/**", (route) =>
    route.fulfill({ status: 200, contentType: "text/javascript", body: "" })
  );
});

test.describe("portfolio smoke test", () => {
  test("page loads with the right title and no errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });

    const res = await page.goto("/", { waitUntil: "networkidle" });
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(/Alvaro Augusto Fernandes/);
    await expect(page.locator("h1")).toContainText("Full Stack Developer");
    expect(errors, errors.join("\n")).toEqual([]);
  });

  test("every section renders", async ({ page }) => {
    await page.goto("/");
    for (const id of sections) {
      const section = page.locator(`#${id}`);
      await section.scrollIntoViewIfNeeded();
      await expect(section, `#${id}`).toBeVisible();
    }
  });

  test("project cards show their images", async ({ page }) => {
    await page.goto("/");
    const projects = page.locator("#projects");
    await projects.scrollIntoViewIfNeeded();
    expect(await projects.locator("h3").count()).toBeGreaterThanOrEqual(3);

    // Every project image that is displayed must actually have loaded.
    const images = projects.locator("img:visible");
    const count = await images.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
        .toBe(true);
    }
  });

  test("CV download link serves a PDF", async ({ page, request }) => {
    await page.goto("/");
    const href = await page.getByRole("link", { name: /Download CV/ }).getAttribute("href");
    expect(href).toBeTruthy();
    const res = await request.get(new URL(href!, page.url()).toString());
    expect(res.status()).toBe(200);
    expect((await res.body()).subarray(0, 5).toString()).toBe("%PDF-");
  });

  test("contact form is ready to send", async ({ page }) => {
    await page.goto("/");
    const contact = page.locator("#contact");
    await contact.scrollIntoViewIfNeeded();
    await expect(contact.locator('input[name="senderEmail"]')).toBeVisible();
    await expect(contact.locator('textarea[name="message"]')).toBeVisible();
    await expect(contact.getByRole("button", { name: /Submit/ })).toBeEnabled();
  });

  test("SEO and social tags are present", async ({ page, request }) => {
    await page.goto("/");
    const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(ogImage).toMatch(/\/og\.png$/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
    for (const path of ["/og.png", "/robots.txt", "/sitemap.xml"]) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
  });

  test("nothing overflows the screen sideways", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  });

  // Direct visits must work too (Apache serves folder/index.html, not x.html).
  for (const slug of ["splitshift", "tradieone"]) {
    test(`direct visit to /projects/${slug} loads`, async ({ request }) => {
      for (const path of [`/projects/${slug}/`, `/projects/${slug}`]) {
        const res = await request.get(path);
        expect(res.status(), path).toBe(200);
        expect(await res.text(), path).toContain("Case study");
      }
    });
  }

  for (const slug of ["splitshift", "tradieone"]) {
    test(`case study /projects/${slug} works`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));

      await page.goto("/");
      const projects = page.locator("#projects");
      await projects.scrollIntoViewIfNeeded();
      await projects.locator(`a[href="/projects/${slug}/"]`).click();
      await expect(page).toHaveURL(new RegExp(`/projects/${slug}/?$`));
      await expect(page.locator("h1")).toBeVisible();
      await expect(page).toHaveTitle(/case study/);
      await expect(page.getByRole("heading", { name: "What I built" })).toBeVisible();
      await expect(page.locator("main img").first()).toBeVisible();

      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth);

      await page.getByRole("link", { name: "All projects" }).first().click();
      await expect(page).toHaveURL(/\/#projects$/);
      expect(errors, errors.join("\n")).toEqual([]);
    });
  }

  test("unknown URLs show the custom 404 page", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist/");
    expect(res?.status()).toBe(404);
    await expect(page.locator("h1")).toHaveText("Page not found");
    await page.getByRole("link", { name: "Go to the home page" }).click();
    await expect(page.locator("#home")).toBeVisible();
  });

  test("structured data describes the person", async ({ page }) => {
    await page.goto("/");
    const json = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(json ?? "{}");
    expect(data["@type"]).toBe("Person");
    expect(data.name).toBe("Alvaro Augusto Fernandes");
  });
});

test("menu highlights the section on screen", async ({ page, isMobile }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  for (const [id, label] of [["about", "About"], ["projects", "Projects"], ["stack", "Stack"], ["experience", "Experience"], ["contact", "Contact"], ["home", "Home"]]) {
    await page.evaluate((i) => document.getElementById(i)!.scrollIntoView({ block: "start" }), id);
    await expect(page.locator("header a.text-red-800"), `${id} (${isMobile ? "mobile" : "desktop"})`).toHaveText(label);
  }
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("timeline cards show without the bounce animation", async ({ page }) => {
    await page.goto("/");
    const card = page.locator("#experience .vertical-timeline-element-content").first();
    await card.scrollIntoViewIfNeeded();
    await expect(card).toBeVisible();
    const animation = await card.evaluate((el) => getComputedStyle(el).animationName);
    expect(animation).toBe("none");
  });

});

test.describe("analytics", () => {
  test("analytics script, when enabled, only counts the real domain", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const script = page.locator('script[src="https://cloud.umami.is/script.js"]');
    test.skip((await script.count()) === 0, "built without NEXT_PUBLIC_UMAMI_WEBSITE_ID");
    await expect(script).toHaveAttribute("data-website-id", /^[0-9a-f-]{36}$/);
    await expect(script).toHaveAttribute("data-domains", "alvarofernandes.com");
  });

  test("key links are tagged for analytics", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /Download CV/ })).toHaveAttribute("data-umami-event", "Download CV");
    await expect(page.locator('#projects a[data-umami-event="Open case study"]')).toHaveCount(2);
  });
});

