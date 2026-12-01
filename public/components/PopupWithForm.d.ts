import { Popup } from "./Popup.js";
type HandleFormSubmit = (datos: Record<string, string>) => void;
export declare class PopupWithForm extends Popup {
    private handleFormSubmit;
    constructor(popupSelector: string, handleFormSubmit: HandleFormSubmit);
    private getInputValues;
    setEventListeners(): void;
    close(): void;
}
export {};
//# sourceMappingURL=PopupWithForm.d.ts.map