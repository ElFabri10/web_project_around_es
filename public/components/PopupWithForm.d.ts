import { Popup } from "./Popup.js";
type HandleFormSubmit = (datos: Record<string, string>) => void;
export declare class PopupWithForm extends Popup {
    private handleFormSubmit;
    private defaultButtonText;
    constructor(popupSelector: string, handleFormSubmit: HandleFormSubmit);
    private getInputValues;
    setEventListeners(): void;
    close(): void;
    renderLoading(isLoading: boolean, loadingText?: string): void;
}
export {};
//# sourceMappingURL=PopupWithForm.d.ts.map