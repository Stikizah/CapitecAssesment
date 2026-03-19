const { test, expect } =require('@playwright/test')
const testdata = JSON.parse(JSON.stringify(require("../testLog.json")))
const LoginPage = require("../pages/loginpage")
const ProductPage = require("../pages/productpage")
const ShoppingPage = require("../pages/shoppingpage")
const CartPage = require("../pages/cartpage")
const CheckOutOverView = require("../pages/checkoutoverviewpage")
const Logout = require("../pages/logoutpage")

test.describe("Data driven Login test", function(){
    for(const data of testdata)
    {
        test.describe(`Login with users ${data.id}`, function()
        {
            test("Part 1: UI Automation with Playwright", async ({page}) => {
                //Open url
                await page.goto('https://www.saucedemo.com/');

                const loginpage = new LoginPage(page)
                await loginpage.verifyLandingPage()
                await loginpage.loginToApplication()

                const productpage = new ProductPage(page)
                await productpage.verifyProductPage()
                await productpage.addToCartApplication() 
                
                const shoppingpage = new ShoppingPage(page)
                await shoppingpage.VerifyAddCart()
                await shoppingpage.verifyShoppingPage()

                const cartpage = new CartPage(page)
                await cartpage.VerifyTextBoxErrorMsg()
                await cartpage.ContinueChachOut()

                const checkOutoverView = new CheckOutOverView(page)
                await checkOutoverView.VerifyOverview()
                await checkOutoverView.CheckOutOverViewStepTwo()
                await checkOutoverView.VerifyCompleted()

                const locgOut = new Logout(page)
                locgOut.ClickLogOutLink()
                locgOut.VerifyLogOut()
            })

        })
    }
})