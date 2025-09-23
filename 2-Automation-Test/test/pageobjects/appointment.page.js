import { browser, $ } from '@wdio/globals'

class AppoinmentPage {

    get facilitySelect () 
    {
        return $('#combo_facility')
    }

    get checkboxReadmission ()
    {
        return $('#chk_hospotal_readmission')
    }

    get mediaProgram ()
    {
        return $('#radio_program_medicaid')
    }

    get visitDate ()
    {
        return $('#txt_visit_date')
    }

    get commentAppointment ()
    {
        return $('#txt_comment')
    }

    get buttonBookAppointment ()
    {
        return $('#btn-book-appointment')
    }

    get confirmAppointment () 
    {
        return $('.col-xs-12.text-center h2')
    }

    async open () {
        await browser.url('https://katalon-demo-cura.herokuapp.com/#appointment')
    }

    async fillForm ({ facility, readmission, program, date, comment}) {

        await this.facilitySelect.selectByVisibleText(facility)

        if (readmission) {
            await this.checkboxReadmission.click()
        }

        if (program.toLowerCase() === 'medicaid') {
            await this.mediaProgram.click()
        }

        if (date) {
            await this.visitDate.setValue(date)
        }

        await this.commentAppointment.setValue(comment)
    }

    async submitAppointment () {
        await this.buttonBookAppointment.click()
    }

    async visitDateValidation () {
        return await this.visitDate.isDisplayed()
    }
}

export default new AppoinmentPage()