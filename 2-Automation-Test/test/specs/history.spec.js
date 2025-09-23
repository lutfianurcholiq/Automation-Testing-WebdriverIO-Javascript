import { browser, $, expect } from '@wdio/globals'
import loginPage from '../pageobjects/login.page'
import historyPage from '../pageobjects/history.page'

describe('History Page', () => {

    before(async () => {
        await loginPage.open()
        await loginPage.login(process.env.CURA_USERNAME, process.env.CURA_PASSWORD)
        await loginPage.loginButton.click()
    }) 

    it('Access History Page in Login', async () => {

        await historyPage.openViaToggle()
        await historyPage.isDisplayed()

        await browser.pause(2000)
    }) 
})