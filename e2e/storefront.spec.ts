import { test, expect } from "@playwright/test"

test("garment selection carries through checkout without payment", async ({ page }) => {
  await page.goto("/shop")
  const product = page.locator('main li a[href^="/products/"]').first()
  await expect(product).toBeVisible()
  await product.click()
  await expect(page).toHaveURL(/\/products\/[^/]+\/[^/]+$/, { timeout: 20000 })
  const name = await page.locator("h1").innerText()
  await page.getByRole("button", { name: "Add to request list" }).click()
  await page.getByRole("link", { name: "View request list" }).click()
  await expect(page).toHaveURL(/\/cart$/)
  await page.getByLabel("Quantity", {exact:true}).fill("12")
  await page.reload()
  await expect(page.getByLabel("Quantity")).toHaveValue("12")
  await page.getByRole("link", { name: "Continue to order details" }).click()
  await expect(page.getByLabel("Product / Service")).toHaveValue(name)
  await expect(page.getByLabel("Quantity")).toHaveValue("12")
  await expect(page.getByText(/No payment is required/)).toBeVisible()
})

test("empty checkout offers a catalogue route", async ({ page }) => {
  await page.goto("/checkout")
  await expect(page.getByRole("heading", { name: "Your list is empty" })).toBeVisible()
  await expect(page.getByRole("link", { name: "Browse the shop" })).toHaveAttribute("href", "/shop")
})

test("catalogue search preserves the search and offers recovery", async ({ page }) => {
  await page.goto("/shop")
  await page.getByLabel("Search garments").fill("no-such-dm-garment-qa")
  await page.getByRole("button", { name: "Search shop" }).click()
  await expect(page.getByRole("heading", { name: "No matching garments" })).toBeVisible()
  await page.getByRole("link", { name: "View all garments" }).click()
  await expect(page.getByLabel("Search garments")).toHaveValue("")
})

test("featured uniforms can be ordered in the chosen quantity", async ({ page }) => {
  await page.goto("/#shop")
  const shop = page.locator("#shop")
  for (const name of ["Nurse scrub uniform", "Bib apron", "School PE kit", "Reflective work uniform"]) {
    const card = shop.getByRole("listitem").filter({has: page.getByRole("heading", {name, exact:true})})
    await expect(card).toBeVisible()
    await card.getByRole("img").scrollIntoViewIfNeeded()
    await expect.poll(() => card.getByRole("img").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  }
  const apron = shop.getByRole("listitem").filter({hasText:"Bib apron"})
  await expect(apron).toContainText("GH₵50 per apron")
  await apron.getByRole("spinbutton").fill("8")
  await apron.getByRole("button", {name:"Add to bag"}).click()
  await apron.getByRole("link", {name:"View bag"}).click()
  await expect(page).toHaveURL(/\/cart$/)
  await expect(page.getByLabel("Quantity", {exact:true})).toHaveValue("8")
  await page.getByRole("link", {name:"Continue to order details"}).click()
  await expect(page.getByLabel("Product / Service")).toHaveValue("Bib apron")
  await expect(page.getByLabel("Quantity")).toHaveValue("8")
})

test("shop filters and upload controls match the catalogue", async ({ page }) => {
  await page.goto("/shop?pricing=listed")
  await expect(page.locator(".dm-results li")).toHaveCount(2)
  await expect(page.locator(".dm-results")).toContainText("GH₵150 per unit")
  await page.goto("/shop?category=school-uniforms")
  await expect(page.locator(".dm-results li").first()).toBeVisible()
  for (const link of await page.locator(".dm-results li .dm-market-link").all()) {
    await expect(link).toHaveAttribute("href", /^\/products\/school-uniforms\//)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth))
  await page.getByRole("link",{name:"Custom order for this category"}).click()
  await expect(page).toHaveURL(/\/products\/school-uniforms$/)
  for (const url of [page.url(), "/order"]) {
    await page.goto(url)
    for(const label of ["Upload your logo","Upload reference designs"]) {
      const input=page.getByLabel(label)
      await expect(input).toHaveAttribute("multiple","")
      await expect(input).toHaveAttribute("accept",/video\/mp4/)
    }
  }
})
