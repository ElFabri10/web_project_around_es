import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    handleFormSubmit;
    constructor(popupSelector, handleFormSubmit) {
        super(popupSelector);
        this.handleFormSubmit = handleFormSubmit;
    }
    getInputValues() {
        const inputs = this.popupElement.querySelectorAll(".popup__input");
        const values = {};
        inputs.forEach((input) => {
            values[input.name] = input.value;
        });
        return values;
    }
    setEventListeners() {
        super.setEventListeners();
        const form = this.popupElement.querySelector(".popup__form");
        form?.addEventListener("submit", (evt) => {
            evt.preventDefault();
            this.handleFormSubmit(this.getInputValues());
        });
    }
    ;
    close() {
        super.close();
        const form = this.popupElement.querySelector(".popup__form");
        form?.reset();
    }
    ;
}
//# sourceMappingURL=PopupWithForm.js.map