export class UserInfo {
    nameElement;
    jobElement;
    avatarElement;
    constructor(selectors) {
        const name = document.querySelector(selectors.nameSelector);
        const job = document.querySelector(selectors.jobSelector);
        const avatar = document.querySelector(selectors.avatarSelector);
        if (name && job && avatar) {
            this.nameElement = name;
            this.jobElement = job;
            this.avatarElement = avatar;
        }
        else {
            throw new Error(`No se encontró el Selector: ${selectors.nameSelector} y ${selectors.jobSelector} y ${selectors.avatarSelector}`);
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
    setAvatar(url) {
        this.avatarElement.src = url;
    }
}
//# sourceMappingURL=UserInfo.js.map