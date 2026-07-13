import {Page} from "@playwright/test";


export default class dynamicControlsPage {

    constructor(readonly page:Page) {

    }

    async open() {
        await this.page.goto('/dynamic_controls')
    }

    async expectPageTitleVisible() {
    }
}