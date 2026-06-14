import {test,expect} from "@playwright/test" 
test (`locator`, async ({ page }) => {
    await page.goto("https://leafground.com/radio.xhtml")
    await page.locator('(//span[@class="ui-radiobutton-icon ui-icon ui-icon-bullet ui-c"]/parent::div)[4]').isEnabled()
    await page.locator('(//div[@class="ui-radiobutton-box ui-widget ui-corner-all ui-state-default ui-state-active"]/span)[4]').click()
    await page.locator('(//div[@class="ui-radiobutton-box ui-widget ui-corner-all ui-state-default ui-state-active"]/span)[4]').isEnabled()
    await page.locator('(//div[@class="ui-radiobutton-box ui-widget ui-corner-all ui-state-default"]/span)[12]').click()
    await page.locator('//label[text()="1-20 Years"]').click()
    await page.locator('//label[text()="21-40 Years"]').isEnabled()

    })