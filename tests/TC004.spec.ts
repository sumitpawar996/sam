import {test} from '@playwright/test'
import { General } from '../lib/General'

test('delete  employee', async ({page})=>{

    let obj = new General(page)
    {
       await obj.openApplication();
        await obj.login();
       await obj.deleteEmployee();
        await obj.logout();

    }
})