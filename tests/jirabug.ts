


//Step1 : Install axios : npm install axios 



/* 
5 points to do API testing in POSTMAN :
1. endpoint
2. CRUD=>POST,GET,... 
3. Authorization : Bearer Token
4. Headers : Content-Type:application/json
5. Body : raw, JSON
*/


import axios from "axios"


async function createIssue() {



   const response = await axios.post("https://hariniaravind.atlassian.net/rest/api/2/issue",


        /**************Request Body********** */
        {
            "fields": {
                "project": {
                    "key": "HAR"
                },
                "issuetype": {
                    "name": "Bug"
                },
                "summary": "Test case for login functonality created through Playwright API",
                "description": "Checking the login functionality"
            }


        },
        /**************Headers********** */
        {
            headers:{
                
                "Content-Type":"application/json"
        },
                /**************Authorization********** */


        auth:{
            "username": "harinivelu98@gmail.com",
            "password":"ATATT3xFfGF0JM8ruNYnUCB1dmQR6xOdqwYZEq9EldZRwFPDFbV4-t0I_8K44Vxkq2QHwCrr2KIAfZu-KhG_7QYN8cod-xibRWm_uMWnaQss1wKrxHOpR8LsKywJw-3bue0lW1DvZMmYWmz95rF6mOERDYu-gRbFAHO1z2p2CaWLerw7WjVrx7g=0D9C621C"
        }


    }


    )


    console.log(response.data);
    




}



createIssue()