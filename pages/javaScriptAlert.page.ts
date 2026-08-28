import {expect, Locator, Page} from "@playwright/test";

export default class JavaScriptAlertPage {

    private readonly title: Locator
    private readonly jsAlertButton: Locator
    private readonly result: Locator

    constructor(private readonly page: Page) {
        this.title = page.getByRole('heading', {
            name: 'JavaScript Alerts'})

        this.jsAlertButton = page.getByRole('button', {
            name: 'Click for JS Alert'})

        this.result = page.getByText('You successfully clicked an alert')
    }

    async open():Promise<void> {
        await this.page.goto('/javascript_alerts')
    }

    async expectPageTitleVisible():Promise<void> {
        await expect(this.title).toBeVisible()
    }

    async handleDialog(message: string):Promise<void> {
        this.page.once('dialog', async dialog => {
            expect(dialog.type()).toBe('alert')
            expect(dialog.message()).toBe(message)
            await dialog.accept()
        })
    }

    async jsAlert():Promise<void> {
        await this.jsAlertButton.click()
    }

    async expectResultVisible(text: string):Promise<void> {
        await expect(this.result).toBeVisible()
        await expect(this.result).toHaveText(text)
    }

}