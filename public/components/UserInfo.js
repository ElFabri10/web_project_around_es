export class UserInfo {
    nameElement;
    jobElement;
    constructor(selectors) {
        const name = document.querySelector(selectors.nameSelector);
        const job = document.querySelector(selectors.jobSelector);
        if (name && job) {
            this.nameElement = name;
            this.jobElement = job;
        }
        else {
            throw new Error(`No se encontró el Selector: ${selectors.nameSelector} y ${selectors.jobSelector}`);
        }
    }
    getUserInfo() {
        return {
            name: this.nameElement.textContent ?? "",
            job: this.jobElement.textContent ?? ""
        };
    }
    setUserInfo(data) {
        this.nameElement.textContent = data.name;
        this.jobElement.textContent = data.job;
    }
}
//# sourceMappingURL=UserInfo.js.map