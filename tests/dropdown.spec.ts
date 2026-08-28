import {test} from "@playwright/test";
import DropdownPage from "../pages/dropdown.page";

const TITLE = 'Dropdown List'
const DROPDOWN_LABEL: string [] = ['Please select an option', 'Option 1', 'Option 2']
const DROPDOWN_VALUES: string[] = ['', '1', '2']

test('Verify default state and select options with index ', async ({page}) => {
    const dropDown = new DropdownPage(page)

    await dropDown.open()
    await dropDown.verifyPageTitle(TITLE)

    // verify the default values
    await dropDown.verifyDropdownVisible()
    await dropDown.verifySelectedOption('Please select an option')

    // select option
    await dropDown.selectOptionByLabel('Option 1')
    await dropDown.verifySelectedOption('Option 1')

    // select option
    await dropDown.selectOption('Option 2')
    await dropDown.verifySelectedOption('Option 2')
})

test('Verify default state and select options with value', async ({page}) => {
    const dropDown = new DropdownPage(page)

    await dropDown.open()
    await dropDown.verifyPageTitle(TITLE)

    // verify the default values
    await dropDown.verifyDropdownVisible()
    await dropDown.verifySelectedOption('Please select an option')

    // select option
    await dropDown.selectOptionByValue('1')
    await dropDown.verifySelectedOption('Option 1')

    // select option
    await dropDown.selectOptionByValue('2')
    await dropDown.verifySelectedOption('Option 2')
})

test('Verify all available options', async ({page}) => {
    const dropDown = new DropdownPage(page)

    await dropDown.open()
    await dropDown.verifyPageTitle(TITLE)

    // verify the default values
    await dropDown.verifyDropdownVisible()

    // verify count and all values
    await dropDown.verifyTotalCount(3)
    await dropDown.verifyAllOptionLabels(DROPDOWN_LABEL)
    await dropDown.verifyAllOptionValues(DROPDOWN_VALUES)
})
