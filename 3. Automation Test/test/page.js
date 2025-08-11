export default class Page {
    constructor() {
        this.title = 'Cura Healthcare Service'
    }

    async open (path) {
        await browser.url(path)
    }
}