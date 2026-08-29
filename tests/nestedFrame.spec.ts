import {test} from "@playwright/test";
import NestedFramePage from "../pages/nestedFrame.page";

test('Multiple iframes', async ({page})=> {
    const iframePage = new NestedFramePage(page)

    await iframePage.open()

    await iframePage.expectTopFrameContent('left', 'LEFT')
    await iframePage.expectTopFrameContent('middle', 'MIDDLE')
    await iframePage.expectTopFrameContent('right', 'RIGHT')

    await iframePage.expectBottomFrameContent('BOTTOM')
})

test('Frame vs Page', async ({page})=> {
    const iframePage = new NestedFramePage(page)

    await iframePage.open()

    await iframePage.expectFrameContent('middle', 'MIDDLE')
    await iframePage.expectFrameContent('bottom', 'BOTTOM')
})

