import { expect } from '@playwright/test'
import { createBdd } from 'playwright-bdd'

const { When, Then } = createBdd()

When(
  'I click on the {string} button {int} times',
  async ({ page }, id: string, times: number) => {
    const button = page.locator(`[data-cy="${id}"]`)
    for (let count = 0; count < times; count++) {
      await button.click()
    }
  }
)

Then(
  'The {string} button should say {string} and be disabled',
  async ({ page }, id: string, message: string) => {
    const button = page.locator(`[data-cy="${id}"]`)
    await expect(button).toHaveText(message)
    await expect(button).toBeDisabled()
  }
)

Then(
  'The {string} switch should say {string}',
  async ({ page }, id: string, message: string) => {
    await expect(page.locator(`[data-cy="${id}"]`)).toContainText(message)
  }
)
