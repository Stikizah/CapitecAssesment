const {expect } =require('@playwright/test')
class LoginPage{
    
    //Initialize locators
    constructor(page){
        this.page = page
        this.verifyHeading = "//h4[normalize-space()='Accepted usernames are:']"
        this.username = "//input[@id='user-name']"
        this.password = "//input[@id='password']"
        this.logInButton = "//input[@id='login-button']"
        this.errorMessage = "//h3[normalize-space()='Epic sadface: Username is required']"
    }

    //Createing method
    async loginToApplication()
    {
        await this.page.fill(this.username, "standard_user")
        await this.page.fill(this.password, "secret_sauce")
        await this.page.click(this.logInButton)
    }

    async verifyLandingPage()
    {
        await expect(this.page.locator(this.verifyHeading)).toBeVisible()
        await this.page.click(this.logInButton)
        await expect(this.page.locator(this.errorMessage)).toBeVisible()
        
    }

}

//Export LoginPage so that i can use into different classis
module.exports = LoginPage
