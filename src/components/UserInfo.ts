export interface UserInfoSelectors{
    nameSelector: string;
    jobSelector: string;
}

export interface UserData {
    name: string;
    job: string;
}

    export class UserInfo {
        private nameElement: HTMLElement;
        private jobElement: HTMLElement;

        constructor(selectors: UserInfoSelectors) {
            const name = document.querySelector<HTMLElement>(selectors.nameSelector);
            const job = document.querySelector<HTMLElement>(selectors.jobSelector);

            if(name && job){
                this.nameElement = name;
                this.jobElement = job;
            } else {
                throw new Error(`No se encontró el Selector: ${selectors.nameSelector} y ${selectors.jobSelector}`);
            }
        }

        public getUserInfo(): UserData{
            return{
                name: this.nameElement.textContent ?? "",
                job : this.jobElement.textContent ??""
            };
        }

        public setUserInfo(data: UserData): void{
            this.nameElement.textContent = data.name;
            this.jobElement.textContent = data.job;
        }
}
