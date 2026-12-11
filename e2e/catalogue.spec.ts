import { test, expect } from "@playwright/test"

test("products page lists categories and opens one", async ({ page }) => {
  await page.goto("/products")

  const firstCategory = page.getByRole("navigation", {name:"Categories"}).getByRole("link", {name:"School Uniforms", exact:true})
  await expect(firstCategory).toBeVisible()
  await firstCategory.click()

  await page.getByRole("link", {name:"Custom order for this category"}).click()
  await expect(page).toHaveURL(/\/products\/[^/]+$/, { timeout: 20000 })
  // The quick-order form's required fields must be present.
  await expect(page.getByText(/quantity/i).first()).toBeVisible()
  await expect(page.getByLabel(/your name/i)).toBeVisible()
  await expect(page.getByLabel(/phone number/i).first()).toBeVisible()
})

test("quick order submit is disabled until Turnstile verification completes", async ({ page }) => {
  await page.goto("/products")
  await page.getByRole("navigation", {name:"Categories"}).getByRole("link", {name:"School Uniforms", exact:true}).click()

  await page.getByRole("link", {name:"Custom order for this category"}).click()
  await expect(page).toHaveURL(/\/products\/[^/]+$/, { timeout: 20000 })
  const submitButton = page.getByRole("button", { name: /submit order/i })
  await expect(submitButton).toBeVisible()
  await expect(submitButton).toBeDisabled()
})
