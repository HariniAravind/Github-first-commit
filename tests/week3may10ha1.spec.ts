/* import {test,expect} from "@playwright/test" 
test (`locator`, async ({ page }) => {
    await page.title();await page.goto("http://leaftaps.com/opentaps/control/main")
    await page.locator('//input[@id="username"]').fill("democsr2")
    await page.locator('//input[@id="password"]').fill("crmsfa")
    await page.locator('//input[@type="submit"]').click()
await page.locator('//div[@id="label"]/a').click()
await page.locator("//a[text()='Leads']").click()
await page.locator("//a[text()='Create Lead']").click()
const companyName=await page.locator('//input[@id="createLeadForm_companyName"]').fill("TCS")
expect(companyName).toBe("TCS")
let firstName=await page.locator('//input[@id="createLeadForm_firstName"]').fill("Harini")
expect(firstName).toBe("Harini")
let lastName=await page.locator('//input[@id="createLeadForm_lastName"]').fill("V")
expect(lastName).toBe("V")
await page.locator('//input[@id="createLeadForm_personalTitle"]').fill("AAA")
await page.locator('//input[@id="createLeadForm_generalProfTitle"]').fill("Mrs")
await page.locator('//input[@id="createLeadForm_annualRevenue"]').fill("100000")
await page.locator('//input[@id="createLeadForm_departmentName"]').fill("QA")
await page.locator('//input[@id="createLeadForm_primaryPhoneNumber"]').fill("9876543210")
await page.locator('//input[@value="Create Lead"]').click()

}) */

//task2
import {test,expect} from "@playwright/test" 
test (`locator`, async ({ page }) => {
   await page.goto("http://leaftaps.com/opentaps/control/main")
    await page.locator('//input[@id="username"]').fill("democsr2")
    await page.locator('//input[@id="password"]').fill("crmsfa")
    await page.locator('//input[@type="submit"]').click()
await page.locator('//div[@id="label"]/a').click()
await page.locator("//a[text()='Leads']").click()
await page.locator("//a[text()='Find Leads']").click()
await page.locator('(//div[@class="x-grid3-cell-inner x-grid3-col-partyId"]/a)[1]').click()
await page.locator("//a[text()='Edit']").click()
await page.locator('//input[@id="updateLeadForm_companyName"]').fill("Qeagle11")
await page.locator('//input[@id="updateLeadForm_annualRevenue"]').fill("1")
await page.locator('//input[@id="updateLeadForm_departmentName"]').fill("QA1")
await page.locator('//textarea[@id="updateLeadForm_description"]').fill("AAA1")
await page.locator('//input[@value="Update"]').click()
let companyName=await page.locator('//span[@id="viewLead_companyName_sp"]').innerText()
let annualRevenue=await page.locator('//span[@id="viewLead_annualRevenue_sp"]').innerText()
let deptName=await page.locator('//span[@id="viewLead_departmentName_sp"]').innerText()
expect(companyName).toBe("Qeagle11 (10098)")
const annualRevenueLocator = page.locator('//span[@id="viewLead_annualRevenue_sp"]');
await expect(annualRevenueLocator).toContainText("$ 1.00");
expect(deptName).toBe("QA1")
}) 

//task3

/* import {test,expect} from "@playwright/test" 
test (`locator`, async ({ page }) => {
    await page.goto("https://login.salesforce.com/")
await page.getByLabel("Username",{exact:true}).fill("dilipkumar.rajendran@testleaf.com")
await page.getByLabel("Password",{exact:true}).fill("TestLeaf@2025")
await page.locator('//input[@id="Login"]').click()
const title = await page.title() 
console.log(title);
const url=await page.url()
console.log(url)
//expect(url).toBe("https://testleaf.my.salesforce.com/secur/frontdoor.jsp?sid=00DdN00000nNHIT%21AQEAQFFtukX3lrjdWTOnLybbLJuhcJKht8VktDWLFlFI8UfcnOQghNIDt0q1oY.jM55RA9fIuQUdSwKIbo1SCS.Q5qTonwJo&apv=1&allp=1&cshc=N0000083XEBN00000nNHIT&display=page")
await page.locator('//div[@class="slds-icon-waffle"]').click()
//await page.getByText("View All",{exact:true}).click()
await page.locator('//lightning-button[@class="slds-button slds-p-horizontal--small"]/button').click()
await page.getByPlaceholder("Search apps or items...",{exact:true}).fill("Service")
await page.locator('(//p[@class="slds-truncate"]/mark)[1]').click()
await page.locator('(//span[text()="Accounts"])[1]').click()
await page.locator('//div[@title="New"]').click()
await page.locator('[name="Name"]').fill("harini1")
await page.locator('//button[@name="SaveEdit"]').click()
let toastMsg=await page.locator('//span[@class="toastMessage slds-text-heading--small forceActionsText"]').innerText()
expect(toastMsg).toBe('Account "harini1" was created.')
})  */