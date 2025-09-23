import { browser, $} from '@wdio/globals'

class historyPage {

    // get history link
    get historyLink () 
    {
        return $('=History')
    }

    get toggleMenu ()
    {
        return $('#menu-toggle')
    }

    get container() 
    {
        return $('#history')
    }

    async openViaToggle () 
    {
        await this.toggleMenu.click()
        await this.historyLink.click()
    }

    async openHistoryPage ()
    {
        await browser.url('/history.php#history')
    }

    async isDisplayed ()
    {
        return this.container.waitForDisplayed({ timeout:5000 })
    }
}

export default new historyPage()