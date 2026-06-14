import { test,expect } from "@playwright/test";


import credentials from "../Data/login.json"; // Data Connectivity is done here


test.describe.serial("Test to be executed in serial mode", () => {


    let records : any; // global


    /* ****************************************************************************** */
    //beforeAll - Load JSON data


    test.beforeAll("Read data from JSON",async () => {


        console.log("beforeAll data connectivity");


        //Assign the imported JSON to records variable


        records=credentials


        console.log(records);  


        
    })


      /* ****************************************************************************** */
    //beforeEach - Login FUnctionality


    test.beforeEach("BeforeEach for login in for each test module", async ({ page }) => {       


            await page.goto("https://leaftaps.com/opentaps/control/main");


            // Dynamic JSON data
            await page.locator("#username").fill(records[0].Username);


            await page.locator("#password").fill(records[0].Password);


            await page.waitForTimeout(3000);


            await page.locator(".decorativeSubmit").click();  
            
            await page.locator('//a[contains(text(),"CRM")]').click()


            console.log("BeforeEach happens for each module");
            
        


    });


        /* ****************************************************************************** */
    //test function


    test("Lead Module",async ({page}) => {


        console.log("Executing Lead Module");


        await page.locator('//a[text()="Leads"]').click()
        
        
    })


      test("Account Module",async ({page}) => {


        console.log("Executing Account Module");
         await page.locator('//a[text()="Accounts"]').click()
        
    })


 /* ****************************************************************************** */
    //afterEach() - Collecting the output of each test
    test.afterEach("Fetch the test status of each test",async ({},testInfo) => { // testInfo is to reterive the output of each test after execution
        
        console.log("Executing after each test");


        console.log(testInfo.status);
        
    })


     /* ****************************************************************************** */
    //afterAll - Pushing the entire report to test management
    test.afterAll("Upload all the reports at ones",async () => {
        
        console.log("Executed after all the test cases have complted or received the output");


        console.log("The report is uploaded into test managment tool");
        
        
    })


});
//import { expect, test } from "@playwright/test";


test.describe.serial("Test annotation",async () => { // grouping of test scripts
    



test.skip(`Test annotation with skip is used when he environment is not ready`, async ({ page }) => {


    await page.goto("https://leaftaps.com/opentaps/control/main");


    await page.locator('//input[@id="username"]').fill("democsr2");


    await page.locator('//input[@id="password"]').fill("crmsfa");


    await page.locator('//input[@class="decorativeSubmit"]').click();


    await page.locator('//a[contains(text(),"CRM")]').click();


    await page.waitForTimeout(3000)


})



test.fixme(`Test annotation fixme is to convey there is an issue in the script `, async ({ page }) => {


    await page.goto("https://leaftaps.com/opentaps/control/main");


    await page.locator('//input[@id="username"]').fill("democsr2");


    await page.locator('//input[@id="password"]').fill("crmsfa");


    await page.locator('//input[@class="decorativeSubmit"]').click();


    await page.locator('//a[contains(text(),"CRM")]').click();


    await page.waitForTimeout(3000)


})


test.fail("Test annotation fail", async ({ page }) => {


    await page.goto("https://leaftaps.com/opentaps/control/main");


    await page.locator('//input[@id="username"]').fill("democsr2");


    await page.locator('//input[@id="password"]').fill("crmsfa");


    await page.locator('//input[@class="decorativeSubmit"]').click();


    //Actual state of button is enabled but  the expected nature of button is disable


    expect(page.locator('//input[@class="decorativeSubmit"]')).toBeDisabled() //negative testing


    await page.locator('//a[contains(text(),"CRM")]').click();


    await page.waitForTimeout(3000)


})


})

/* hooks -> The execution flow before and after the actual test execution.
------
test.beforeAll --> before all test it will be executed
test.beforeEach --> before each test it will be executed
test.afterEach -->  after each test it will be executed
test.afterAll --> after all test it will be executed




Other Test Annotation 
---


test.only --> focus on a specific test.
test.skip --> ignore the test from execution
test.fixme --> track and know failures that are yet tp be fixed
test.fail --> for negative testing --> test has to fail is the expectation
test.slow --> triple the timeout of the tests execution --> 30 s --> 60 s for the entire test execution
test.describe --> grouping the test depending on the status of the other test.
test.use -->use the functionalities */


/* When the test execution is passed means expectation not met that is button not disbaled yet
 When the test execution is failed means expectation is met that is button is disbaled*/