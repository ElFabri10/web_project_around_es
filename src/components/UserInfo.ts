export interface UserInfoSelectors{
    nameSelector: string;
    jobSelector: string;
    avatarSelector: string
}

export interface UserInfoData {
    name: string;
    job: string;
}

    export class UserInfo {
        private nameElement: HTMLElement;
        private jobElement: HTMLElement;
        private avatarElement: HTMLImageElement;

        constructor(selectors: UserInfoSelectors) {
            const name = document.querySelector<HTMLElement>(selectors.nameSelector);
            const job = document.querySelector<HTMLElement>(selectors.jobSelector);
            const avatar = document.querySelector<HTMLImageElement>(selectors.avatarSelector);

            if(name && job && avatar){
                this.nameElement = name;
                this.jobElement = job;
                this.avatarElement = avatar;
                
            } else {
                throw new Error(`No se encontró el Selector: ${selectors.nameSelector} y ${selectors.jobSelector} y ${selectors.avatarSelector}`);
            }
        }

        public getUserInfo(): UserInfoData{
            return{
                name: this.nameElement.textContent ?? "",
                job : this.jobElement.textContent ??""
            };
        }

        public setUserInfo(data: UserInfoData): void{
            this.nameElement.textContent = data.name;
            this.jobElement.textContent = data.job;
        }

        public setAvatar(url: string): void{
            this.avatarElement.src = url;
        }
    

}
