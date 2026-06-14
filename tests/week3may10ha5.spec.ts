import {test,expect} from "@playwright/test" 
test (`locator`, async ({ page }) => {
    await page.goto("https://leafground.com/select.xhtml")
    await page.selectOption('//select[@class="ui-selectonemenu"]',{value:'Selenium'})
    let dropDownValues=await page.locator('//select[@class="ui-selectonemenu"]/option')
    let dropDownCount=await dropDownValues.count()
    console.log('the dropdown values are ${dropDownCount}')
    for(let i=0;i<dropDownCount;i++)
    {
console.log(await dropDownValues.nth(i).innerText())
    }
     await page.locator('(//div[@class="ui-selectonemenu-trigger ui-state-default ui-corner-right"])[1]').click()
     await page.locator('//li[text()="India"]').click()
     await page.locator('//label[text()="Select City"]').click()
     await page.locator('//li[text()="Chennai"]').click()
/* let dropDownValues1=await page.locator('//li[@class="ui-selectonemenu-item ui-selectonemenu-list-item ui-corner-all"]/option')
let dropDownCount1=await dropDownValues1.count()
for(let j=0;j<dropDownCount1;j++)
    {
console.log(await dropDownValues1.nth(j).innerText())

    } */
   /*  expect(dropDownValues1.nth(0)).toBe("Bengaluru")
    expect(dropDownValues1.nth(1)).toBe("Chennai")
    expect(dropDownValues1.nth(2)).toBe("Delhi") */
await page.locator('//span[@class="ui-button-icon-primary ui-icon ui-icon-triangle-1-s"]').click()
await page.locator('//li[text()="AWS"]').click()
await page.locator('//span[@class="ui-button-icon-primary ui-icon ui-icon-triangle-1-s"]').click()
await page.locator('//li[text()="Appium"]').click()
await page.locator('//span[@class="ui-button-icon-primary ui-icon ui-icon-triangle-1-s"]').click()
await page.locator('//li[text()="Playwright"]').click()
await page.locator('//label[text()="Select Language"]').click()
await page.locator('//li[text()="Tamil"]').click()
await page.locator('//label[text()="Tamil"]').click()
let dropDownValues2=await page.locator('//li[text()="Select Language"]/option')
let dropDownCount2=await dropDownValues2.count()
  console.log('the dropdown values are ${dropDownCount2}')
for(let k=0;k<dropDownCount2;k++)
    {
console.log(await dropDownValues2.nth(k).innerText())

    }
await page.locator('//label[text()="Select Values"]').click()
await page.locator('//li[text()="இரண்டு"]').click()
    })