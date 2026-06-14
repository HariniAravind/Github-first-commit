import { test } from "@playwright/test";
import path from "path";


//Method-1 - Learn to Upload the file with input tag and type=file


test("Learn to Upload the file with input tag and type=file", async ({ page }) => {


    await page.goto("https://the-internet.herokuapp.com/upload");


    const uploadFile = page.locator('[id="file-upload"]'); // reference of the locator to upload/ inject the file to the locator


    uploadFile.setInputFiles(path.join(__dirname, '../../Data/Absolute.png'));


    await page.waitForTimeout(3000);


})


//Method-2 Without the input tag and type="file"


test.only("Upload file - Without the input tag and type='file'", async ({ page }) => {


    await page.goto("https://leafground.com/file.xhtml");


    const filePromise = page.waitForEvent("filechooser"); // filePromise is a variable that holds an unresolved promise


    await page.locator('//span[@role="button"]').click();


    const fileUpload = await filePromise


    await fileUpload.setFiles([path.join(__dirname,"../Data/primg1.jpeg"),path.join(__dirname,"../Data/primg2.jpeg")],);


    await page.waitForTimeout(3000)
})