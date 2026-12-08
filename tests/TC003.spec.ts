import {test} from '@playwright/test'
import { General } from '../lib/General'

test('@Smoke_edit  employee', async ({page})=>{

    let obj = new General(page)
    {
       await obj.openApplication();
        await obj.login();
        //await obj.addNewEmployee();
        await obj.editEmployee();
        await obj.logout();

    }
})