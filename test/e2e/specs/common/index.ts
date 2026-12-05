import { expect } from '@playwright/test'
import { createBdd } from 'playwright-bdd'

const { Given, When, Then } = createBdd()

Given('I open the home page', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
})

Given('I refresh the page', async ({ page }) => {
  await page.reload()
})

When(
  'I fill the {string} field with {string}',
  async ({ page }, id: string, value: string) => {
    await page.locator(`[data-cy="${id}"]`).fill(value)
  }
)

Then('I should see heading {string}', async ({ page }, heading: string) => {
  await expect(page.getByRole('heading', { name: heading })).toBeVisible()
})

Then('I should see text {string}', async ({ page }, text: string) => {
  await expect(page.getByText(text, { exact: false })).toBeVisible()
})

Then('I should not see text {string}', async ({ page }, text: string) => {
  await expect(page.getByText(text, { exact: false })).toBeHidden()
})

Then(
  'the account menu should show {string}',
  async ({ page }, name: string) => {
    await expect(page.locator('[data-cy="user-menu-trigger"]')).toHaveAttribute(
      'aria-label',
      `Account: ${name}`
    )
  }
)

Given('I can see the {string} element', async ({ page }, id: string) => {
  await expect(page.locator(`[data-cy="${id}"]`)).toBeVisible()
})

When('I click on the {string} element', async ({ page }, id: string) => {
  await page.locator(`[data-cy="${id}"]`).click()
})

When('I hover over the {string} element', async ({ page }, id: string) => {
  await page.locator(`[data-cy="${id}"]`).hover()
})

When(
  'I move the pointer to the {string} element',
  async ({ page }, selector: string) => {
    await page.locator(selector).hover()
  }
)

When('I click on the {string} button', async ({ page }, name: string) => {
  await page.getByRole('button', { name }).click()
})

When(
  'I trigger the {string} event on the {string} element',
  async ({ page }, event: string, id: string) => {
    await page.locator(`[data-cy="${id}"]`).dispatchEvent(event)
  }
)

Then('I see {string} in the title', async ({ page }, title: string) => {
  await expect(page).toHaveTitle(new RegExp(title))
})

Then(
  'The {string} style on the {string} element should be {string}',
  async ({ page }, style: string, id: string, value: string) => {
    await expect(page.locator(`[data-cy="${id}"]`)).toHaveCSS(style, value)
  }
)

Then(
  'The {string} element should have class {string}',
  async ({ page }, id: string, className: string) => {
    await expect(page.locator(`[data-cy="${id}"]`)).toHaveClass(
      new RegExp(`\\b${className}\\b`)
    )
  }
)

Then(
  'The {string} element should not have class {string}',
  async ({ page }, id: string, className: string) => {
    await expect(page.locator(`[data-cy="${id}"]`)).not.toHaveClass(
      new RegExp(`\\b${className}\\b`)
    )
  }
)

Then('I should see the {string} element', async ({ page }, id: string) => {
  await expect(page.locator(`[data-cy="${id}"]`)).toBeVisible()
})
