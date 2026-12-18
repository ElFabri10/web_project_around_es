import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    handleFormSubmit;
    defaultButtonText;
    constructor(popupSelector, handleFormSubmit) {
        super(popupSelector);
        this.handleFormSubmit = handleFormSubmit;
        const button = this.popupElement.querySelector(".popup__button");
        this.defaultButtonText = button?.textContent ?? "";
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
    renderLoading(isLoading, loadingText = "Guardando...") {
        const button = this.popupElement.querySelector(".popup__button");
        if (button) {
            button.textContent = isLoading ? "Guardando..." : "Crear";
        }
    }
}
//# sourceMappingURL=PopupWithForm.js.map