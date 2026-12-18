export interface UserInfoSelectors {
    nameSelector: string;
    jobSelector: string;
    avatarSelector: string;
}
export interface UserInfoData {
    name: string;
    job: string;
}
export declare class UserInfo {
    private nameElement;
    private jobElement;
    private avatarElement;
    constructor(selectors: UserInfoSelectors);
    getUserInfo(): UserInfoData;
    setUserInfo(data: UserInfoData): void;
    setAvatar(url: string): void;
}
//# sourceMappingURL=UserInfo.d.ts.map