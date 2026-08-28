import {expect, Locator, Page} from "@playwright/test";

export default class DynamicLoadingPage {

    readonly title: Locator
    readonly content: Locator
    readonly loader: Locator
    readonly startButton: Locator


    constructor(private readonly page: Page) {
        this.title = page.getByRole('heading', {
            name: 'Dynamically Loaded Page Elements'})

        this.content = page.getByRole('heading', {
            name: 'Hello World!'})

        this.loader = page.locator('#loading')

        this.startButton = page.getByRole('button', {
            name: 'Start'})
    }

    async open(pageNumber: number): Promise<void> {
        await this.page.goto(`/dynamic_loading/${pageNumber}`)
    }

    async expectPageTitleVisible(): Promise<void> {
        await expect(this.title).toBeVisible()
    }

    async expectContentHiddenInitially(): Promise<void> {
        await expect(this.content).toBeHidden()
    }

    async start(): Promise<void> {
        await this.startButton.click()
    }

    async expectLoaderVisible(): Promise<void> {
        await expect(this.loader).toBeVisible()
    }

    async expectLoaderHidden(): Promise<void> {
        await expect(this.loader).toBeHidden({timeout: 7000})
    }

    async expectContentVisible(): Promise<void> {
        await expect(this.content).toBeVisible()
    }

    async expectContentText(text: string): Promise<void> {
        await expect(this.content).toHaveText(text)
    }

    async expectContentNotPresent(): Promise<void> {
        await expect(this.content).toHaveCount(0)
    }
}