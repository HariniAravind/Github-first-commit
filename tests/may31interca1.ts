import { PageRules } from "./may31interca.js";
import { BasePage } from "./may31absca.js";
class LoginPage extends BasePage implements PageRules
{
  
    
  verifyPage():void
  {
    console.log("login page verified successfully")
  }   
  enterUsername()
  {
    console.log("HARINI");

  }
  enterPassword()
  {
    console.log("AAA");
  }
  clickLogin()
  {
    console.log("CLICK LOGIN");
  }
}
class ProductPage extends BasePage implements PageRules
{
    verifyPage(): void {
        console.log("product page verified successfully")
    }
    searchProduct()
    {
     console.log("product searched is mobile")   
    }
    addToCart()
    {
        console.log("Mobile added to cart") 
    }
}
const obj = new LoginPage()
const obj1 = new ProductPage()
obj.waitForPageLoad()
obj.verifyPage()
obj.enterUsername()
obj.enterPassword()
obj.clickLogin()
obj.getPageTitle()
obj1.verifyPage()
obj1.waitForPageLoad()
obj1.searchProduct()
obj1.addToCart()
obj1.getPageTitle()

