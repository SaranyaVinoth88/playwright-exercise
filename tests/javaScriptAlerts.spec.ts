import {test} from "@playwright/test";
import JavaScriptAlertPage from "../pages/javaScriptAlert.page";

const MESSAGE = 'I am a JS Alert'
const RESULT_MESSAGE = 'You successfully clicked an alert'

test('Handle an Alert', async ({page})=> {
    const jsAlertPage = new JavaScriptAlertPage(page)

    await jsAlertPage.open()
    await jsAlertPage.expectPageTitleVisible()

    await jsAlertPage.handleDialog(MESSAGE)

    await jsAlertPage.jsAlert()
    await jsAlertPage.expectResultVisible(RESULT_MESSAGE)
})

