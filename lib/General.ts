//to provide re-usable functions/ methods related to whole application

import { Global } from "./Global";

export class General extends Global {
    // extends means inheritance 
    // reusable functions methods related to whole app
    //user defined method

    async openApplication()
    {

        await this.page.goto(this.url);
        console.log("Application open")

    }

    async login(){

        await this.page.locator(this.textbox_loginname).fill(this.username);
        await this.page.locator(this.textbox_password).fill(this.password);
        await this.page.locator(this.button_login).click();


    }
    async logout (){
        await this.page.locator(this.button_logout).click();

    }

    async addNewEmployee(){

        const frame =  this.page.frameLocator(this.frame_empinfo)
        await frame.locator(this.button_add).click();
        await frame.locator(this.textbox_empfirstname).fill(this.empfirtname)
        await frame.locator(this.textbox_emplastname).fill(this.emmplastname)
        await frame.locator(this.button_save).click();
    }

    async editEmployee()
    {
        const frame =  this.page.frameLocator(this.frame_empinfo)
        await frame.locator(this.Button_searchdropdown).selectOption(this.selectoption);
        await frame.locator(this.textbox_searchfor).fill(this.empfirtname)
        await frame.locator(this.button_seach).click();
        await frame.locator(this.select_employee).click()
        await frame.locator(this.button_edit).click();
        await frame.locator(this.button_Save).click();

    }

    async deleteEmployee()
    {

        const frame =  this.page.frameLocator(this.frame_empinfo)
        await frame.locator(this.Button_searchdropdown).selectOption('Emp. First Name');
        await frame.locator(this.textbox_searchfor).fill(this.empfirtname)
        await frame.locator(this.button_seach).click();
        const checkboxes = frame.locator(this.select_checkbox);
        await checkboxes.nth(1).check();
        await frame.locator(this.button_delete).click();
        
        
    }
    

}