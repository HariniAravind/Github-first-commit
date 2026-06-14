import { test ,expect} from "@playwright/test";

test("Learn to interact with webelements present inside frames", async ({ page }) => {

    await page.goto("https://leafground.com/frame.xhtml");

    //interact with a webelement in the DOM using frameLocator()

    const frame2Ref = page.frameLocator('[src="default.xhtml"]') // out of 4 frames I am choosing one of them(frame 2) using CSS selectors

     await frame2Ref.locator("#Click").click()
    const buttonText = await frame2Ref.locator("//button[text()='Hurray! You Clicked Me.']").innerText();

    console.log(buttonText);

    await page.waitForTimeout(3000)

expect(buttonText).toBe("Hurray! You Clicked Me.")

})