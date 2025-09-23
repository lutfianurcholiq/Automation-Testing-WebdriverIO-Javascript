import { browser, $, expect } from '@wdio/globals'
import loginPage from "../pageobjects/login.page";
import appointmentPage from "../pageobjects/appointment.page";

describe('Appointment Form', () => {

    before(async () => {
        await loginPage.open()
        await loginPage.login(process.env.CURA_USERNAME, process.env.CURA_PASSWORD)
        await loginPage.loginButton.click()
    })

    it.only('Should be fill appointment form with correct', async () => {

        // await appointmentPage.open()

        await appointmentPage.fillForm(
            {
                facility: 'Seoul CURA Healthcare Center',
                readmission: 'Yes',
                program: 'medicaid',
                date: '12/08/2025',
                comment: 'TEST APPOINTMENT WITH CORRECT'
            }
        )

        await appointmentPage.submitAppointment()

        // expected result
        await expect(browser).toHaveUrl('https://katalon-demo-cura.herokuapp.com/appointment.php#summary')

        await expect(appointmentPage.confirmAppointment).toBeDisplayed()
        await expect(appointmentPage.confirmAppointment).toHaveText('Appointment Confirmation')
    })

    it('Should be fill appointment form with visit date (required) incorrect', async () => {

        await appointmentPage.open()

        await appointmentPage.fillForm(
            {
                facility: 'Seoul CURA Healthcare Center',
                readmission: 'Yes',
                program: 'medicaid',
                date: '',
                comment: 'TEST APPOINTMENT WITH INCORRECT'
            }
        )

        await appointmentPage.submitAppointment()

        // expected result
        const validationVisitDate = await appointmentPage.visitDateValidation()
        await expect(validationVisitDate).toBe(true)
    })
})