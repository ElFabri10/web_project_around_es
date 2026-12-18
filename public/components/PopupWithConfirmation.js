import { Popup } from "./Popup.js";
export class PopupWithConfirmation extends Popup {
    handleConfirm = null;
    setConfirmAction(action) {
        this.handleConfirm = action;
    }
    setEventListeners() {
        super.setEventListeners();
        const confirmButton = this.popupElement.querySelector(".popup__button");
        confirmButton?.addEventListener("click", () => {
            this.handleConfirm?.();
        });
    }
}
//# sourceMappingURL=PopupWithConfirmation.js.map