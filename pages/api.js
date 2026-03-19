const {expect } =require('@playwright/test')
class ApiCalls{
    constructor(request) 
    {
        // Initialize properties using data from the request object
        this.data = request.data;
        this.options = request.options;
        console.log("Object initialized with request:", request);
    } 

    async AuthenticateAndretrieveJWTtoken()
    {
        const authdata = {
            "email": "Nhlaka.sticks@outlook.com",
            "password": "123456"
        }

        // Create a new Request object with a URL and options
        const myRequest = new Request("https://reqres.in/api/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        }, 
            data:authdata
        });

        // The Request object can then be used in a fetch() call
        fetch(myRequest)
        .then(response => response.json())
        .then(data => console.log(data));

    }

    async AuthenticateAndGet()
    {
        // Create a GET Request object with a URL and options
        const myRequest = new Request("https://reqres.in/api/users", {
        method: "GET",
        headers: {
                     "Content-Type": "application/json",
                     "My API Key": "reqres_2c75777b86d848729735b85826ff63e9"
                }
        });

        // The Request object can then be used in a fetch() call
        fetch(myRequest)
        .then(response => response.json())
        .then(data => console.log(data));

    }

}
module.exports = ApiCalls