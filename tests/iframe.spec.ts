import {test} from "@playwright/test";
import NestedFramePage from "../pages/nestedFrame.page";

const IFRAME_CONTENT = 'Your content goes here.'

test('Interact with an iframe', async ({page})=> {
    const iframePage = new NestedFramePage(page)

    await iframePage.open()
    // await iframePage.expectPageTitleVisible()

    await iframePage.expectTopFrameContent('left', 'LEFT')
})

