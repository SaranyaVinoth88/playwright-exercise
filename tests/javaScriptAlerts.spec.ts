import {test} from "@playwright/test";
import JavaScriptAlertPage from "../pages/javaScriptAlert.page";

const ALERT_MESSAGE = 'I am a JS Alert'
const CONFIRM_MESSAGE = 'I am a JS Confirm'
const PROMPT_MESSAGE = 'I am a JS prompt'
const ALERT_RESULT = 'You successfully clicked an alert'
const ACCEPT_DIALOG_RESULT = 'You clicked: Ok'
const DISMISS_DIALOG_RESULT = 'You clicked: Cancel'
const ACCEPT_PROMPT_RESULT = 'You entered: Senior Playwright Engineer'
const DISMISS_PROMPT_RESULT = 'You entered: null'

test('Handle an Alert', async ({page})=> {
    const jsAlertPage = new JavaScriptAlertPage(page)

    await jsAlertPage.open()
    await jsAlertPage.expectPageTitleVisible()

    await jsAlertPage.dialogHandler(ALERT_MESSAGE, 'alert', 'accept')

    await jsAlertPage.jsAlert()
    await jsAlertPage.expectResultVisible(ALERT_RESULT)
})


test('Accept Confirm Dialog', async ({page})=> {

    const jsAlertPage = new JavaScriptAlertPage(page)

    await jsAlertPage.open()
    await jsAlertPage.expectPageTitleVisible()

    await jsAlertPage.dialogHandler(CONFIRM_MESSAGE, 'confirm', 'accept')

    await jsAlertPage.jsConfirm()
    await jsAlertPage.expectResultVisible(ACCEPT_DIALOG_RESULT)
})

test('Dismiss Confirm Dialog', async ({page})=> {

    const jsAlertPage = new JavaScriptAlertPage(page)

    await jsAlertPage.open()
    await jsAlertPage.expectPageTitleVisible()

    await jsAlertPage.dialogHandler(CONFIRM_MESSAGE, 'confirm', 'dismiss')

    await jsAlertPage.jsConfirm()
    await jsAlertPage.expectResultVisible(DISMISS_DIALOG_RESULT)
})

test('Accept Prompt Dialog', async ({page})=> {

    const jsAlertPage = new JavaScriptAlertPage(page)

    await jsAlertPage.open()
    await jsAlertPage.expectPageTitleVisible()

    await jsAlertPage.dialogHandler(PROMPT_MESSAGE, 'prompt', 'accept','Senior Playwright Engineer')

    await jsAlertPage.jsPrompt()
    await jsAlertPage.expectResultVisible(ACCEPT_PROMPT_RESULT)
})


test('Dismiss Prompt Dialog', async ({page})=> {

    const jsAlertPage = new JavaScriptAlertPage(page)

    await jsAlertPage.open()
    await jsAlertPage.expectPageTitleVisible()

    await jsAlertPage.dialogHandler(PROMPT_MESSAGE, 'prompt', 'dismiss')

    await jsAlertPage.jsPrompt()
    await jsAlertPage.expectResultVisible(DISMISS_PROMPT_RESULT)
})