import { browser, $ } from '@wdio/globals'
// import Page from '../page'

class LoginPage {

    // field username
    get username () 
    {
        return $('#txt-username')
    }

    get password () 
    {
        return $('#txt-password')
    }

    get loginButton () 
    {
        return $('button#btn-login')
    }

    // get profileMenu () 
    // {
    //     return $('#menu-toggle')
    // }

    async open () {
        await browser.url('https://katalon-demo-cura.herokuapp.com/profile.php#login')
    }

    async login(username, password) {
        await this.username.setValue(username)
        await this.password.setValue(password)
    }

    async submit () {
        await this.loginButton.click()
    }
}

export default new LoginPage()