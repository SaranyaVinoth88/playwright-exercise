import { test } from '@playwright/test';
import AddRemoveElementsPage from "../pages/checkbox/dynamic";


let addRemovePage: AddRemoveElementsPage;

test.beforeEach(async ({ page }) => {
    addRemovePage = new AddRemoveElementsPage(page);
    await addRemovePage.open();
    await addRemovePage.expectLoaded();
    await addRemovePage.expectDeleteButtonCount(0);
});

test('adds one element and removes it', async (): Promise<void> => {

    await addRemovePage.addElements(1);
    await addRemovePage.expectDeleteButtonCount(1);

    await addRemovePage.deleteElements(1);
    await addRemovePage.expectDeleteButtonCount(0);
});

test('adds ten elements and removes all elements', async ():Promise<void> => {

    await addRemovePage.addElements(10);
    await addRemovePage.expectDeleteButtonCount(10);

    await addRemovePage.deleteAllElements();
    await addRemovePage.expectDeleteButtonCount(0);
});

test('removes the third element from five elements', async (): Promise<void> => {

    await addRemovePage.addElements(5);
    await addRemovePage.expectDeleteButtonCount(5);

    await addRemovePage.deleteElementAtPosition(3);
    await addRemovePage.expectDeleteButtonCount(4);
});