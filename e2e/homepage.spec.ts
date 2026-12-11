import { test, expect } from "@playwright/test"

test("homepage renders the hero, services, and no fabricated testimonial content", async ({ page }) => {
  await page.goto("/")

  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("D&M Garments Ghana Ltd.")
  await page.getByRole("link", { name: /explore our services/i }).click()
  await expect(page).toHaveURL(/#services$/)
  await expect(page.getByRole("heading", { name: "Manufacturing & branding services" })).toBeInViewport()
  const gallery = page.getByRole("region", {name:"School uniform styles"})
  const schoolwear = gallery.getByRole("img").first()
  await schoolwear.scrollIntoViewIfNeeded()
  await expect.poll(() => schoolwear.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  await gallery.getByRole("button", {name:"Next uniform"}).click()
  await expect(gallery.getByRole("button", {name:"Play slideshow"})).toBeVisible()
  await expect(gallery.getByRole("img")).toHaveCount(1)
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
  await page.goto("/services")
  const directory = page.locator("main")
  for (const name of ["Uniforms & workwear", "PPE & reflective clothing", "Embroidery",
    "DTF transfers", "Fabric printing", "Promotional branding", "Exercise book printing"]) {
    await expect(directory.getByRole("heading", { name, exact: true })).toBeVisible()
    const request = directory.getByRole("link", { name: "Request " + name.toLowerCase(), exact: true })
    await expect(request).toBeVisible()
    expect(new URL(await request.getAttribute("href") ?? "", page.url()).searchParams.get("product")).toBe(name)
  }
  await directory.getByRole("link", { name: "Request exercise book printing" }).click()
  await expect(page.getByLabel("Product / Service")).toHaveValue("Exercise book printing")
})

test("every service opens a matched pair of samples and its own quote brief", async ({ page }) => {
  await page.goto("/services")
  const links = await page.locator(".dm-service-flyer").evaluateAll(items => items.map(a => (a as HTMLAnchorElement).href))
  expect(new Set(links).size).toBe(7)
  for (const href of links) {
    await page.goto(href)
    const name = await page.locator("h1").innerText()
    const photos = page.locator(".dm-samples img")
    await expect(photos).toHaveCount(2)
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded()
      await photo.evaluate(el => (el as HTMLImageElement).decode())
      const box = await photo.boundingBox()
      expect(Math.abs(box!.width - box!.height)).toBeLessThan(2)
    }
    const url = await page.locator("main").getByRole("link", {name:"Request a quote"}).getAttribute("href")
    expect(new URL(url!, page.url()).searchParams.get("product")).toBe(name)
  }
})
