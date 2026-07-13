import { expect, type Locator, type Page } from '@playwright/test';

export default class AddRemoveElementsPage {
    readonly addElementButton: Locator;
    readonly heading: Locator;
    readonly deleteButtons: Locator;

    constructor(private readonly page: Page) {
        this.addElementButton = page.getByRole('button', {
            name: 'Add Element',
        });

        this.heading = page.getByRole('heading', {
            name: 'Add/Remove Elements',
        });

        this.deleteButtons = page.getByRole('button', {
            name: 'Delete',
        });
    }

    async open(): Promise<void> {
        await this.page.goto('/add_remove_elements/');
    }

    async expectLoaded(): Promise<void> {
        await expect(this.heading).toBeVisible();
    }

    async addElements(count: number): Promise<void> {
        if (count < 0) {
            throw new Error('Element count cannot be negative.');
        }

        for (let index = 0; index < count; index++) {
            await this.addElementButton.click();
        }
    }

    async deleteElements(count: number): Promise<void> {
        const currentCount = await this.deleteButtons.count();

        if (count < 0 || count > currentCount) {
            throw new Error(
                `Cannot delete ${count} elements. Current count: ${currentCount}.`
            );
        }

        for (let index = 0; index < count; index++) {
            await this.deleteButtons.first().click();
        }
    }

    async deleteElementAtPosition(position: number): Promise<void> {
        const currentCount = await this.deleteButtons.count();

        if (position < 1 || position > currentCount) {
            throw new Error(
                `Position ${position} is invalid. Current count: ${currentCount}.`
            );
        }

        await this.deleteButtons.nth(position - 1).click();
    }

    async deleteAllElements(): Promise<void> {
        while (await this.deleteButtons.count() > 0) {
            await this.deleteButtons.first().click();
        }
    }

    async expectDeleteButtonCount(count: number): Promise<void> {
        await expect(this.deleteButtons).toHaveCount(count);
    }
}