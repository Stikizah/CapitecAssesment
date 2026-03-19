const {expect } =require('@playwright/test')
class CheckOutOverView{
    constructor(page)
    {
        this.page = page
        this.finishButton = "//button[@id='finish']"
        this.overViewmsg = "//span[@class='title']"
        this.verifyCompleted = "//h2[normalize-space()='Thank you for your order!']"
    }

    async CheckOutOverViewStepTwo()
    {
        await this.page.click(this.finishButton)
        // await this.page.pause()
    }

    async VerifyOverview()
    {
        await expect(this.page.locator(this.overViewmsg)).toContainText('Checkout: Overview')
    }

    async VerifyCompleted()
    {
        await expect(this.page.locator(this.verifyCompleted)).toContainText('Thank you for your order!')
   
        await this.page.pause()
    }
}
module.exports = CheckOutOverView