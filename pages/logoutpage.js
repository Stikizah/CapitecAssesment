const {expect } =require('@playwright/test')
class LogOut{
    constructor(page)
    {
        this.page = page
        this.OpenMenu = "//button[@id='react-burger-menu-btn']"
        this.backToProduct = "//button[@id='back-to-products']"
        this.verifyLogOut = '[data-test="title"]'
        this.verifyHomePage = "#root"
    }

    async ClickLogOutLink()
    {
        await this.page.click(this.backToProduct)
        await this.page.click(this.OpenMenu)
        await this.page.pause()
    }

    async VerifyLogOut()
    {
        await expect(this.page.locator(this.verifyLogOut)).toContainText('Products')
        await expect(this.page.locator(this.verifyHomePage)).toContainText('Swag Labs')
        
    }
    
}
module.exports = LogOut