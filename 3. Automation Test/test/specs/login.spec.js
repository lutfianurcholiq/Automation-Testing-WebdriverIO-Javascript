import { browser, $, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page'

describe('Login Form', () => {
    it('should login with username and password correct', async () => {
        await LoginPage.open()
        await LoginPage.username.setValue('John Doe')
        await LoginPage.password.setValue('ThisIsNotAPassword')
        await LoginPage.loginButton.click()

        await expect(browser).toHaveUrl('https://katalon-demo-cura.herokuapp.com/#appointment')
    })

    it.only('should login with username and password incorrect', async () => {
        await LoginPage.open()
        await LoginPage.username.setValue('John Do')
        await LoginPage.password.setValue('ThisIsNotAPasswor')
        await LoginPage.loginButton.click()

        // find validate login failed
        const validate = await $('.text-danger')
        await expect(validate).toHaveText(expect.stringContaining('Login failed!'))
    })

    it('should login with username and password empty field', async () => {
        await LoginPage.open()
        await LoginPage.username.setValue('')
        await LoginPage.password.setValue('')
        await LoginPage.loginButton.click()

        // find validate login failed
        const validate = await $('.text-danger')
        await expect(validate).toHaveText(expect.stringContaining('Login failed!'))
    })
})