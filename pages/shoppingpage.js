const {expect } =require('@playwright/test')
class ShoppingPage{
    constructor(page)
    {
        this.page = page
        this.shoppingButton = '[data-test="shopping-cart-link"]'
        this.yourCartMsg = "//span[@class='title']"
    }

    async VerifyAddCart()
    {
        await this.page.click(this.shoppingButton)
    }

    async verifyShoppingPage()
    {
        await expect(this.page.locator(this.yourCartMsg)).toContainText('Your Cart')
    }
}

module.exports = ShoppingPage