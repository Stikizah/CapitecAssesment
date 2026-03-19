const {expect } =require('@playwright/test')
class CartPage{
    constructor(page)
    {
        this.page = page
        this.checkoutButton = "//button[@id='checkout']"
        this.f_name = "//input[@id='first-name']"
        this.l_name = "//input[@id='last-name']"
        this.zicode = "//input[@id='postal-code']"
        this.continueButton = "//input[@id='continue']"
        this.ErrorMsg = "//h3[normalize-space()='Error: First Name is required']"
    }

    async ContinueChachOut()
    {
        await this.page.fill(this.f_name,"Nhlakanipho")
        await this.page.fill(this.l_name, "Mthalane")
        await this.page.fill(this.zicode, "3200")
        await this.page.click(this.continueButton)
    }

    async VerifyTextBoxErrorMsg()
    {
        await this.page.click(this.checkoutButton)
        await this.page.click(this.continueButton)
        await expect(this.page.locator(this.ErrorMsg)).toContainText('Error: First Name is required')
    }
}

module.exports = CartPage