import {expect, Locator, Page} from "@playwright/test";

export default class JavaScriptAlertPage {

    private readonly title: Locator
    private readonly jsAlertButton: Locator
    private readonly jsConfirmButton: Locator
    private readonly jsPromptButton: Locator
    private readonly result: Locator

    constructor(private readonly page: Page) {
        this.title = page.getByRole('heading', {
            name: 'JavaScript Alerts'})

        this.jsAlertButton = page.getByRole('button', {
            name: 'Click for JS Alert'})

        this.jsConfirmButton = page.getByRole('button', {
            name: 'Click for JS Confirm'})

        this.jsPromptButton = page.getByRole('button', {
            name: 'Click for JS Prompt'})

        this.result = page.locator('#result')
    }

    async open():Promise<void> {
        await this.page.goto('/javascript_alerts')
    }

    async expectPageTitleVisible():Promise<void> {
        await expect(this.title).toBeVisible()
    }

    async dialogHandler(
        message: string,
        type: 'alert' | 'confirm' | 'prompt',
        action: 'accept' | 'dismiss',
        promptText?: string):Promise<void> {
        this.page.once('dialog', async dialog => {
            expect(dialog.type()).toBe(type)
            expect(dialog.message()).toBe(message)
            if(action == 'accept') {
                await dialog.accept(promptText)
            } else {
                await dialog.dismiss()
            }
        })
    }

    async jsAlert():Promise<void> {
        await this.jsAlertButton.click()
    }

    async jsConfirm():Promise<void> {
        await this.jsConfirmButton.click()
    }

    async jsPrompt():Promise<void> {
        await this.jsPromptButton.click()
    }

    async expectResultVisible(text: string):Promise<void> {
        await expect(this.result).toBeVisible()
        await expect(this.result).toHaveText(text)
    }

}