import { test } from '@playwright/test';
import CheckboxPage from "../pages/checkbox/checkbox";

test('user can select and deselect checkboxes', async ({ page }) => {
    const checkboxPage = new CheckboxPage(page);

    await checkboxPage.open();
    await checkboxPage.expectPageToBeVisible();
    await checkboxPage.expectCheckboxCount(2);
    await checkboxPage.expectDefaultState();
    await checkboxPage.toggleCheckboxes();
    await checkboxPage.expectToggledState();
});