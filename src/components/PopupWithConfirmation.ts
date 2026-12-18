import { Popup } from "./Popup.js";

type HandleConfirm = () => void;

export class PopupWithConfirmation extends Popup{
    private handleConfirm: HandleConfirm | null = null;

    public setConfirmAction(action: HandleConfirm): void {
        this.handleConfirm = action;
    }

    public setEventListeners(): void {
        super.setEventListeners();

        const confirmButton = this.popupElement.querySelector<HTMLButtonElement>(".popup__button");

        confirmButton?.addEventListener("click", () => {
            this.handleConfirm?.();
        })
    }
}