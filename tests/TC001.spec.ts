import {test} from '@playwright/test'
import { General } from '../lib/General';




test('@Smoke_login logout', async ({page})=>{

    let obje = new General (page)
   await obje.openApplication ();
    await obje.login();
    await obje.logout ();
})
