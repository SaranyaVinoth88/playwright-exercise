import { expect, type Locator, type Page } from '@playwright/test';

export default class DynamicControlsPage {
    readonly heading: Locator;
    readonly checkbox: Locator;
    readonly removeButton: Locator;
    readonly addButton: Locator;
    readonly message: Locator;
    readonly input: Locator;
    readonly enableButton: Locator;
    readonly disableButton: Locator;
    readonly checkboxLoader: Locator;
    readonly inputLoader: Locator;

    constructor(private readonly page: Page) {
        this.heading = page.getByRole('heading', { name: 'Dynamic Controls' });

        const checkboxSection = page.locator('#checkbox-example');
        this.checkbox = checkboxSection.locator('input[type="checkbox"]');
        this.removeButton = checkboxSection.getByRole('button', { name: 'Remove' });
        this.addButton = checkboxSection.getByRole('button', { name: 'Add' });
        this.checkboxLoader = checkboxSection.locator('#loading');

        const inputSection = page.locator('#input-example');
        this.input = inputSection.getByRole('textbox');
        this.enableButton = inputSection.getByRole('button', { name: 'Enable' });
        this.disableButton = inputSection.getByRole('button', { name: 'Disable' });
        this.inputLoader = inputSection.locator('#loading');

        this.message = page.locator('#message');
    }

    async open(): Promise<void> {
        await this.page.goto('/dynamic_controls');
    }

    async expectPageTitleVisible(): Promise<void> {
        await expect(this.heading).toBeVisible();
    }

    async expectCheckboxDefaultState(): Promise<void> {
        await expect(this.checkbox).toBeVisible();
        await expect(this.checkbox).not.toBeChecked();
    }

    async removeCheckbox(): Promise<void> {
        await this.removeButton.click();
    }

    async expectCheckboxLoading(): Promise<void> {
        await expect(this.checkboxLoader).toBeVisible();
    }

    async expectCheckboxRemoved(): Promise<void> {
        await expect(this.checkbox).toHaveCount(0);
    }

    async addCheckbox(): Promise<void> {
        await this.addButton.click();
    }

    async expectCheckboxAdded(): Promise<void> {
        await expect(this.checkbox).toBeVisible();
        await expect(this.checkbox).not.toBeChecked();
    }

    async expectInputDisabled(): Promise<void> {
        await expect(this.input).toBeDisabled();
    }

    async enableInput(): Promise<void> {
        await this.enableButton.click();
    }

    async expectInputLoading(): Promise<void> {
        await expect(this.inputLoader).toBeVisible();
    }

    async expectInputEnabled(): Promise<void> {
        await expect(this.input).toBeEnabled();
    }

    async fillInput(value: string): Promise<void> {
        await this.input.fill(value);
    }

    async expectInputValue(value: string): Promise<void> {
        await expect(this.input).toHaveValue(value);
    }

    async disableInput(): Promise<void> {
        await this.disableButton.click();
    }

    async expectStatusMessage(expectedMessage: string): Promise<void> {
        await expect(this.message).toBeVisible();
        await expect(this.message).toHaveText(expectedMessage);
    }
}