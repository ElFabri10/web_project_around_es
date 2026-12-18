import type { CardData, UserData } from "../utils/Types.js";
interface ApiOptions {
    baseUrl: string;
    headers: Record<string, string>;
}
declare class Api {
    private baseUrl;
    private headers;
    constructor(options: ApiOptions);
    getUserInfo(): Promise<UserData>;
    getCards(): Promise<CardData[]>;
    updateUserInfo(name: string, about: string): Promise<UserData>;
    addCard(name: string, link: string): Promise<CardData>;
    cambiarEstado(_id: string, isLiked: boolean): Promise<CardData>;
    eliminarTarjeta(_id: string): Promise<{
        message: string;
    }>;
    actualizarAvatar(avatar: string): Promise<UserData>;
}
export declare const miApi: Api;
export {};
//# sourceMappingURL=Api.d.ts.map