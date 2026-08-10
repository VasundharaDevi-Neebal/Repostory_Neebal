export class EmployeePage {

    constructor(page) {
        this.page = page;
        this.searchBox = page.locator("#search");
        this.searchButton = page.locator("#searchBtn");
    }

    async searchEmployee(empName) {
        await this.searchBox.fill(empName);
        await this.searchButton.click();
    }

}