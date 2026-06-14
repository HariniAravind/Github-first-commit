import {test,expect} from "@playwright/test" 
test (`locator`, async ({ page }) => {
    let title1 = await page.title();await page.goto("http://leaftaps.com/opentaps/control/main")
    await page.locator('//input[@id="username"]').fill("democsr2")
    await page.locator('//input[@id="password"]').fill("crmsfa")
    await page.locator('//input[@type="submit"]').click()
await page.locator('//div[@id="label"]/a').click()
await page.locator("//a[text()='Leads']").click()
await page.locator("//a[text()='Create Lead']").click()
await page.locator('//input[@id="createLeadForm_companyName"]').fill("TCS")
await page.locator('//input[@id="createLeadForm_firstName"]').fill("Harini")
await page.locator('//input[@id="createLeadForm_lastName"]').fill("V")
await page.locator('//input[@id="createLeadForm_personalTitle"]').fill("AAA")
await page.locator('//input[@id="createLeadForm_generalProfTitle"]').fill("Mrs")
await page.locator('//input[@id="createLeadForm_annualRevenue"]').fill("100000")
await page.locator('//input[@id="createLeadForm_departmentName"]').fill("QA")
await page.locator('//input[@id="createLeadForm_primaryPhoneNumber"]').fill("9876543210")
await page.locator('//input[@value="Create Lead"]').click()
title1 = await page.title();
console.log(`The page title is: ${title1}`);

})