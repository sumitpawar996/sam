import {test} from '@playwright/test'
import { General } from '../lib/General';
test.describe('Regression Test suite', ()=>{


    test('login logout', async ({page})=>{
    
        let obje = new General (page)
       await obje.openApplication ();
        await obje.login();
        await obje.logout ();
    });
    test('add new employee', async ({page})=>{

    let obj = new General(page)
    {
       await obj.openApplication();
        await obj.login();
        await obj.addNewEmployee();
        await obj.logout();

    }
});

test('edit  employee', async ({page})=>{

    let obj = new General(page)
    {
       await obj.openApplication();
        await obj.login();
        //await obj.addNewEmployee();
        await obj.editEmployee();
        await obj.logout();

    }
});

})