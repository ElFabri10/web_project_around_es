import { defaultFormConfig } from "../utils/constants.js";
export class FormValidator {
    config;
    formElement;
    inputList;
    submitButton;
    constructor(config, formElement) {
        this.config = config;
        this.formElement = formElement;
        this.inputList = Array.from(this.formElement.querySelectorAll(this.config.inputSelector));
        const button = this.formElement.querySelector(this.config.submitSelectorButton);
        this.submitButton = button;
    }
    hideInputError(input) {
        const errorElement = this.formElement.querySelector(`#${input.id}-error`);
        input.classList.remove(this.config.inputErrorClass);
        if (errorElement) {
            errorElement.textContent = "";
            errorElement.classList.remove(this.config.errorClass);
        }
    }
    checkInputValidity(input) {
        const errorElement = this.formElement.querySelector(`#${input.id}-error`);
        if (input.validity.valid) {
            input.classList.remove(this.config.inputErrorClass);
            if (errorElement) {
                errorElement.textContent = "";
                errorElement.classList.remove(this.config.errorClass);
            }
        }
        else {
            input.classList.add(this.config.inputErrorClass);
            if (errorElement) {
                errorElement.textContent = input.validationMessage;
                errorElement.classList.add(this.config.errorClass);
            }
        }
    }
    toggleButtonState() {
        if (!this.submitButton)
            return;
        const hasInvalid = this.inputList.some((input) => !input.validity.valid);
        this.submitButton.classList.toggle(this.config.desactivateButton, hasInvalid);
        this.submitButton.disabled = hasInvalid;
    }
    setEventListeners() {
        this.toggleButtonState();
        this.inputList.forEach((input) => {
            input.addEventListener("input", (evt) => {
                const target = evt.target;
                this.checkInputValidity(target);
                this.toggleButtonState();
            });
        });
    }
    enableValidation() {
        this.setEventListeners();
    }
    resetValidation() {
        this.inputList.forEach((input) => {
            this.hideInputError(input);
        });
        this.toggleButtonState();
    }
}
//# sourceMappingURL=FormValidator.js.map