// to provide test data and objects / elements related to whole application

//to provide re-usable functions/ methods related to whole application
import {Page} from '@playwright/test'

export class Global {
        // page refernce for whole project
     constructor (public page: Page) {

        //  to need to call page in every testcase
     }

//************test Data************* */
// test data contain url, username password

public url: string = "https://sureshitacademy.in/hrms/login.php";
public username: string = "sureshit";
public password : string = "sureshit";
public empfirtname : string = "Sumit"
public emmplastname : string = "Pawar"

/*****************object / elements ************/

public textbox_loginname : string ="//input[@name='txtUserName']";

public textbox_password : string ="//input[@name='txtPassword']";

public button_login : string ="//input[@name='Submit']";

public button_logout : string ="//a[text()='Logout']";

public frame_empinfo : string ="//iframe[@name='rightMenu']"

public button_add :string ="//input[@value='Add']"

public textbox_empfirstname: string ="//input[@name='txtEmpFirstName']"

public textbox_emplastname: string = "//input[@name='txtEmpLastName']"

public button_save: string ="//input[@value='Save']"

public Button_searchdropdown: string = "//select[@name='loc_code']"

public selectoption : string = "//option[@value='1']"

public textbox_searchfor: string ="//input[@name='loc_name']"

public button_seach: string ="//input[@value='Search']"

public select_employee: string ="(//a[@target='_self'][contains(text(),'Sumit')])[3]"

public button_edit: string = "//input[@id='btnEditPers']"

public button_Save: string ="//input[@id='btnEditPers']"

public select_checkbox : string ="//input[@name='chkLocID[]']"

public button_delete: string ="input[value='Delete']"




}