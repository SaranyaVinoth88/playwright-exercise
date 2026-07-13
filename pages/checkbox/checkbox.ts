import { expect, type Locator, type Page } from '@playwright/test';

export default class CheckboxPage {
    readonly heading: Locator;
    readonly checkboxes: Locator;
    readonly firstCheckbox: Locator;
    readonly secondCheckbox: Locator;

    constructor(private readonly page: Page) {
        this.heading = page.getByRole('heading', { name: 'Checkboxes' });
        this.checkboxes = page.locator('input[type="checkbox"]');
        this.firstCheckbox = this.checkboxes.nth(0);
        this.secondCheckbox = this.checkboxes.nth(1);
    }

    async open(): Promise<void> {
        await this.page.goto('/checkboxes');
    }

    async expectPageToBeVisible(): Promise<void> {
        await expect(this.heading).toBeVisible();
    }

    async expectCheckboxCount(count: number): Promise<void> {
        await expect(this.checkboxes).toHaveCount(count);
    }

    async expectDefaultState(): Promise<void> {
        await expect(this.firstCheckbox).not.toBeChecked();
        await expect(this.secondCheckbox).toBeChecked();
    }

    async toggleCheckboxes(): Promise<void> {
        await this.firstCheckbox.check();
        await this.secondCheckbox.uncheck();
    }

    async expectToggledState(): Promise<void> {
        await expect(this.firstCheckbox).toBeChecked();
        await expect(this.secondCheckbox).not.toBeChecked();
    }
}