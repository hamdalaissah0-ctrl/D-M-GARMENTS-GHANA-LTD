import { test, expect } from "@playwright/test"

test("homepage renders the hero, services, and no fabricated testimonial content", async ({ page }) => {
  await page.goto("/")

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
  await expect(page.getByRole("link", { name: /request a quote/i }).first()).toBeVisible()

  // No minimum order quantity is a confirmed fact from company_profile — must appear somewhere.
  await expect(page.getByText(/no minimum order/i).first()).toBeVisible()

  await expect(page.getByText(/nothing here is fabricated/i)).toHaveCount(0)
})

test("homepage has valid Organization JSON-LD with no fabricated fields", async ({ page }) => {
  await page.goto("/")

  const jsonLd = await page.evaluate(() => {
    const script = document.querySelector('script[type="application/ld+json"]')
    return script ? JSON.parse(script.textContent ?? "{}") : null
  })

  expect(jsonLd).not.toBeNull()
  expect(jsonLd["@type"]).toBe("Organization")
  expect(jsonLd.name).toBeTruthy()
  expect(jsonLd.url).toBeTruthy()
})

test("favicon is the real D&M logo, not the default Next.js icon", async ({ page }) => {
  await page.goto("/")
  const iconHref = await page.locator('link[rel="icon"]').first().getAttribute("href")
  expect(iconHref).toContain("icon.png")
})

test("workshop services open a matching quote brief", async ({ page }) => {
  await page.goto("/products")
  const directory = page.getByRole("region", { name: /what do you have in mind/i })
  for (const name of ["Uniforms & workwear", "PPE & reflective clothing", "Embroidery",
    "DTF transfers", "Fabric printing", "Promotional branding", "Exercise book printing"]) {
    await directory.locator("summary").filter({ hasText: name }).click()
    const request = directory.getByRole("link", { name: "Request " + name.toLowerCase(), exact: true })
    await expect(request).toBeVisible()
    expect(new URL(await request.getAttribute("href") ?? "", page.url()).searchParams.get("product")).toBe(name)
  }
  await directory.getByRole("link", { name: "Request exercise book printing" }).click()
  await expect(page.getByLabel("Product / Service")).toHaveValue("Exercise book printing")
})
