export interface UserInfoSelectors {
    nameSelector: string;
    jobSelector: string;
}
export interface UserData {
    name: string;
    job: string;
}
export declare class UserInfo {
    private nameElement;
    private jobElement;
    constructor(selectors: UserInfoSelectors);
    getUserInfo(): UserData;
    setUserInfo(data: UserData): void;
}
//# sourceMappingURL=UserInfo.d.ts.map