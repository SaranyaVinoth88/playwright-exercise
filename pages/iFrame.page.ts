import {expect, Locator, Page} from "@playwright/test";

export default class IframePage {

    private readonly title: Locator
    private readonly frameContents: Locator

    constructor(private readonly page: Page) {
        this.title = page.getByRole('heading', {
            name: 'An iFrame containing the TinyMCE WYSIWYG Editor'})

        this.frameContents = page.frameLocator(
            '#mce_0_ifr').locator('body')
    }

    async open():Promise<void> {
        await this.page.goto('/iframe')
    }

    async expectPageTitleVisible():Promise<void> {
        await expect(this.title).toBeVisible()
    }

    async expectIFrameContent(text: string):Promise<void> {
        await expect(this.frameContents).toBeVisible()
        await expect(this.frameContents).toHaveText(text)
    }
}