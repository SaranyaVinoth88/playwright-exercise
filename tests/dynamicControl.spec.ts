import { test } from '@playwright/test';
import DynamicControlsPage from '../pages/dynamicControl.page';

test.describe('Dynamic Controls', () => {

    test('removes and restores the checkbox', async ({ page }) => {
        const dynamicControlsPage = new DynamicControlsPage(page);

        await dynamicControlsPage.open();
        await dynamicControlsPage.expectPageTitleVisible();

        // Initial state
        await dynamicControlsPage.expectCheckboxDefaultState();

        // Remove
        await dynamicControlsPage.removeCheckbox();
        await dynamicControlsPage.expectCheckboxLoading();

        await dynamicControlsPage.expectCheckboxRemoved();
        await dynamicControlsPage.expectStatusMessage("It's gone!");

        // Add
        await dynamicControlsPage.addCheckbox();
        await dynamicControlsPage.expectCheckboxLoading();

        await dynamicControlsPage.expectCheckboxAdded();
        await dynamicControlsPage.expectStatusMessage("It's back!");
    });


    test('enables, fills and disables the input', async ({ page }) => {
        const dynamicControlsPage = new DynamicControlsPage(page);

        const inputValue = 'Senior Playwright Engineer';

        await dynamicControlsPage.open();
        await dynamicControlsPage.expectPageTitleVisible();

        // Initial state
        await dynamicControlsPage.expectInputDisabled();

        // Enable
        await dynamicControlsPage.enableInput();
        await dynamicControlsPage.expectInputLoading();

        await dynamicControlsPage.expectInputEnabled();
        await dynamicControlsPage.expectStatusMessage("It's enabled!");

        // Fill
        await dynamicControlsPage.fillInput(inputValue);
        await dynamicControlsPage.expectInputValue(inputValue);

        // Disable
        await dynamicControlsPage.disableInput();
        await dynamicControlsPage.expectInputLoading();

        await dynamicControlsPage.expectInputDisabled();
        await dynamicControlsPage.expectStatusMessage("It's disabled!");

        // The value should remain after disabling
        await dynamicControlsPage.expectInputValue(inputValue);
    });

});