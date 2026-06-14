

//TASK 1

/*import {test,expect} from "@playwright/test" 
test (`locator`, async ({ page }) => {
    await page.goto("https://login.salesforce.com/")
    await page.locator("//input[@id='username']").fill("dilipkumar.rajendran@testleaf.com")
    await page.locator("//input[@id='password']").fill("TestLeaf@2025")
     await page.locator("//input[@id='Login']").click()
     await page.locator("(//a[@class='slds-context-bar__label-action dndItem']/span)[3]").click()
     await page.locator("(//a[@class='forceActionLink']/div)[1]").click()
      await page.locator("(//button[@class='slds-combobox__input slds-input_faux fix-slds-input_faux slds-combobox__input-value'])[2]").click()
       await page.locator("//lightning-base-combobox-item[@data-value='Mrs.']").click()
    await page.locator("//input[@placeholder='Last Name']").fill("Harini")
       await page.locator("//input[@name='Company']").fill("TCS")
       await page.locator("(//button[@class='slds-button slds-button_brand'])[3]").click()
       let leadName1=await page.locator("//lightning-formatted-name[@slot='primaryField']").innerText()
      expect(leadName1).toBe("Mrs. Harini")
})*/


//TASK 2

/* import {test,expect} from "@playwright/test" 
test (`locator`, async ({ page }) => {
    await page.goto("https://login.salesforce.com/")
    await page.locator("//input[@id='username']").fill("dilipkumar.rajendran@testleaf.com")
    await page.locator("//input[@id='password']").fill("TestLeaf@2025")
     await page.locator("//input[@id='Login']").click()
     await page.locator("(//a[@class='slds-context-bar__label-action dndItem']/span)[3]").click()
     await page.locator("(//a[@title='Harini2']//span)[1]").click()
      await page.locator("(//button[@name='Edit'])[1]").click()
      await page.locator("//input[@placeholder='Last Name']").clear();
    await page.locator("//input[@placeholder='Last Name']").fill("Harini2222")
    await page.locator("//input[@name='Company']").clear();
       await page.locator("//input[@name='Company']").fill("TCS2222")
       await page.locator("(//button[@class='slds-button slds-button_brand'])[3]").click()
       let leadName1=await page.locator("//lightning-formatted-name[@slot='primaryField']").innerText()
      expect(leadName1).toBe("Mrs. Harini2222")
}) */

      //task 3
/* import {test,expect} from "@playwright/test" 
test (`locator`, async ({ page }) => {
    await page.goto("https://login.salesforce.com/")
    await page.locator("//input[@id='username']").fill("dilipkumar.rajendran@testleaf.com")
    await page.locator("//input[@id='password']").fill("TestLeaf@2025")
     await page.locator("//input[@id='Login']").click()
     await page.locator('//button[@class="slds-button slds-context-bar__button slds-icon-waffle_container slds-show"]/div').click()
     await page.locator('//button[text()="View All"]').click()
     await page.locator('//p[text()="Individuals"]').click()
     await page.locator('//div[@title="New"]').click()
    await page.locator('//input[@placeholder="Last Name"]').fill("Harini")
    await page.locator('(//span[@class=" label bBody"])[3]').click()
    let individualName=await page.locator("(//span[@class='uiOutputText'])[1]").innerText()
      expect(individualName).toBe("Harini")

})  */

      //task4
import {test,expect} from "@playwright/test" 
test (`locator`, async ({ page }) => {
    await page.goto("https://login.salesforce.com/")
    await page.locator("//input[@id='username']").fill("dilipkumar.rajendran@testleaf.com")
    await page.locator("//input[@id='password']").fill("TestLeaf@2025")
     await page.locator("//input[@id='Login']").click()
     await page.locator('//button[@class="slds-button slds-context-bar__button slds-icon-waffle_container slds-show"]/div').click()
     await page.locator('//button[text()="View All"]').click()
     await page.locator('//p[text()="Individuals"]').click()
    await page.locator('//input[@placeholder="Search this list..."]').fill("Harini1")
     await page.locator('//input[@placeholder="Search this list..."]').press('Enter')
     //await page.locator('//input[@placeholder="Search this list..."]').press('Escape')
     await page.locator('(//button[@class="slds-button slds-button_icon-border slds-button_icon-x-small"]/lightning-primitive-icon)[1]').click()
    await page.locator('(//a[@class="select"])[1]').click()
    await page.locator('//a[@title="Mr."]').click()
    await page.locator('//input[@placeholder="First Name"]').fill("V")
    await page.locator('(//span[@class=" label bBody"])[3]').click()
    let lastName= await page.locator('(//a[@class="slds-truncate"]//span)[1]').innerText()
    expect(lastName).toBe("V Harini")


}) 