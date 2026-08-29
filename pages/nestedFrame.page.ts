import {expect, Frame, FrameLocator, Locator, Page} from "@playwright/test";

export default class NestedFramePage {

    private readonly topFrame: FrameLocator
    private readonly bottomFrame: FrameLocator

    constructor(private readonly page: Page) {

        this.topFrame = page.frameLocator('[name="frame-top"]')

        this.bottomFrame = page.frameLocator('[name="frame-bottom"]')
    }

    async open():Promise<void> {
        await this.page.goto('/nested_frames')
    }

    async expectTopFrameContent(
        framePosition: 'left'| 'right' | 'middle',
        text: string): Promise<void> {
        await expect(this.topFrame.frameLocator(
            `[name="frame-${framePosition}"]`).locator('body')).toHaveText(text)
    }

    async expectBottomFrameContent(text:string): Promise<void> {
        await expect(this.bottomFrame.locator('body')).toHaveText(text)
    }

    async expectFrameContent(
        framePosition: 'left' |'right' | 'middle' |'top' |'bottom' ,text: string) {
        const frame: Frame = this.page.frames().find(frame=> frame.name() === `frame-${framePosition}`)

        if(!frame) {
            throw  new Error(`Frame not found: frame-${framePosition}` )
        }

        await expect(frame.locator('body')).toHaveText(text)
    }
}