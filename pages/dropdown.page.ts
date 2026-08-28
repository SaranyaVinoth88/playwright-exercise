import {expect, Locator, Page} from "@playwright/test";

export default class DropdownPage {

    readonly title: Locator
    readonly dropdownList: Locator

    constructor(private readonly page: Page) {
        this.title = page.getByRole('heading')
        this.dropdownList = page.getByRole('combobox')
    }

    async open(): Promise<void> {
        await this.page.goto('/dropdown')
    }

    async verifyPageTitle(title: string): Promise<void> {
        await expect(this.title).toHaveText(title)
    }

    async verifyDropdownVisible(): Promise<void> {
        await expect(this.dropdownList).toBeVisible()
    }

    async selectOption(option: string): Promise<void> {
        await this.dropdownList.selectOption(option)
    }

    async verifySelectedOption(text: string) {
        await expect(
            this.dropdownList.locator('option:checked')
        ).toHaveText(text)
    }

    async selectOptionByValue(values: string): Promise<void> {
        await this.dropdownList.selectOption({value: values})
    }

    async selectOptionByLabel(label: string): Promise<void> {
        await this.dropdownList.selectOption({label: label})
    }

    async selectOptionByIndex(indexValue: number): Promise<void> {
        await this.dropdownList.selectOption({index: indexValue})
    }

    async verifyTotalCount(count: number) {
        await expect(
            this.dropdownList.locator('option')
        ).toHaveCount(count)
    }

    async verifyAllOptionLabels(text: string[]) {
        await expect(
            this.dropdownList.locator('option')
        ).toHaveText(text)
    }

    async verifyAllOptionValues(values: string[]) {

        const actualValues = await this.dropdownList.locator('option').evaluateAll(
            options => options.map(option => (option as HTMLOptionElement).value)
        )
        expect(actualValues).toEqual(values)
    }
}