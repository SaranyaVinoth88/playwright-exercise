import {test} from "@playwright/test";
import DynamicLoadingPage from "../pages/dynamicLoading.page";
const CONTENT_TEXT = 'Hello World!'

test('Dynamic Loading - Hidden element becomes visible', async ({page}) => {
    const dynamicLoadingPage = new DynamicLoadingPage(page)

    // open and verify the title and content hidden
    await dynamicLoadingPage.open(1)
    await dynamicLoadingPage.expectPageTitleVisible()
    await dynamicLoadingPage.expectContentHiddenInitially()

    // start and check the indicator
    await dynamicLoadingPage.start()

    await dynamicLoadingPage.expectLoaderVisible()
    await dynamicLoadingPage.expectLoaderHidden()

    // verify text content
    await dynamicLoadingPage.expectContentVisible()
    await dynamicLoadingPage.expectContentText(CONTENT_TEXT)
})

test('Dynamic Loading - Element is created dynamically', async ({page}) => {
    const dynamicLoadingPage = new DynamicLoadingPage(page)

    // open and verify the title and content hidden
    await dynamicLoadingPage.open(2)
    await dynamicLoadingPage.expectPageTitleVisible()
    await dynamicLoadingPage.expectContentNotPresent()

    // start and check the indicator
    await dynamicLoadingPage.start()

    await dynamicLoadingPage.expectLoaderVisible()
    await dynamicLoadingPage.expectLoaderHidden()

    // verify text content
    await dynamicLoadingPage.expectContentVisible()
    await dynamicLoadingPage.expectContentText(CONTENT_TEXT)
})