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
  await page.getByLabel("Quantity").fill("12")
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
  await expect(page.getByRole("link", { name: "Browse the garment catalogue" })).toHaveAttribute("href", "/shop")
})

test("catalogue search preserves the search and offers recovery", async ({ page }) => {
  await page.goto("/shop")
  await page.getByLabel("Search garments").fill("no-such-dm-garment-qa")
  await page.getByRole("button", { name: "Search catalogue" }).click()
  await expect(page.getByRole("heading", { name: "No matching garments" })).toBeVisible()
  await page.getByRole("link", { name: "View all garments" }).click()
  await expect(page.getByLabel("Search garments")).toHaveValue("")
})
