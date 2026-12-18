import { Popup } from "./Popup.js";
type HandleConfirm = () => void;
export declare class PopupWithConfirmation extends Popup {
    private handleConfirm;
    setConfirmAction(action: HandleConfirm): void;
    setEventListeners(): void;
}
export {};
//# sourceMappingURL=PopupWithConfirmation.d.ts.map