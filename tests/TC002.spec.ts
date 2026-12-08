import {test} from '@playwright/test'
import { General } from '../lib/General'

test('@Regression_add new employee', async ({page})=>{

    let obj = new General(page)
    {
       await obj.openApplication();
        await obj.login();
        await obj.addNewEmployee();
        await obj.logout();
        console.log("app executed")

    }
})
