const { test, expect } =require('@playwright/test')

const ApiCalls = require("../pages/api")

test("Part 2: API Automation with Playwright", async ({request}) => {
    {
        const apicalls = new ApiCalls(request)
        await apicalls.AuthenticateAndretrieveJWTtoken()
        await apicalls.AuthenticateAndGet()

    }
})
