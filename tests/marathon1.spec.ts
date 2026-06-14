import { test ,expect} from "@playwright/test";

test("Marothon1", async ({ page }) => {


    await page.goto("https://dev331650.service-now.com")
    await page.locator("#user_name").fill("admin")
    await page.locator("#user_password").fill("Ig@-R6iFfOv1")
    
    
    

      })