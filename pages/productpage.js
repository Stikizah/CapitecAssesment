const {expect } =require('@playwright/test')
class ProductPage{
    
    constructor(page)
    {
        this.page = page
        this.verifyTitle = "//span[@class='title']"
        this.addtocartbutton = "[data-test='add-to-cart-sauce-labs-backpack']"
        this.verifyRemoveButton = "//button[@id='remove-sauce-labs-backpack']"
    }

    async addToCartApplication()
    {
        await this.page.click(this.addtocartbutton)
        await expect(this.page.locator(this.verifyRemoveButton)).toBeVisible()
    }

    async verifyProductPage()
    {
        await expect(this.page.locator(this.verifyTitle)).toBeVisible()
    }
}

module.exports = ProductPage