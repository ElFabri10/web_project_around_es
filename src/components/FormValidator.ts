import { defaultFormConfig } from "../utils/constants.js";

type FormConfig = typeof defaultFormConfig;

export class FormValidator {
    private config: FormConfig;
    private formElement: HTMLFormElement;
    private inputList: HTMLInputElement[];
    private submitButton: HTMLButtonElement  | null;

    constructor (config: FormConfig, formElement: HTMLFormElement) {
        this.config = config;
        this.formElement = formElement;

        this.inputList = Array.from(
        this.formElement.querySelectorAll<HTMLInputElement>(this.config.inputSelector)
    );

        const button = this.formElement.querySelector<HTMLButtonElement>(
        this.config.submitSelectorButton);
        this.submitButton = button;
}

         private hideInputError(input: HTMLInputElement): void {
    const errorElement = this.formElement.querySelector<HTMLElement>(
        `#${input.id}-error`
    );

    input.classList.remove(this.config.inputErrorClass);
    if (errorElement) {
        errorElement.textContent = "";
        errorElement.classList.remove(this.config.errorClass);
    }
}
        private checkInputValidity(input: HTMLInputElement): void {  
        const errorElement = this.formElement.querySelector<HTMLElement>(
            `#${input.id}-error`
        );

        if (input.validity.valid) {
            input.classList.remove(this.config.inputErrorClass);
            if (errorElement) {
                errorElement.textContent = "";
                errorElement.classList.remove(this.config.errorClass);
            }
        } else {
            input.classList.add(this.config.inputErrorClass);
            if (errorElement) {
                errorElement.textContent = input.validationMessage;
                errorElement.classList.add(this.config.errorClass);
            }
        }
    }
        private toggleButtonState(): void {
        if (!this.submitButton) return;

        const hasInvalid = this.inputList.some((input) => !input.validity.valid);

        this.submitButton.classList.toggle(this.config.desactivateButton, hasInvalid);
        this.submitButton.disabled = hasInvalid;
    }
        private setEventListeners(): void {
        this.toggleButtonState();

        this.inputList.forEach((input: HTMLInputElement) => {
            input.addEventListener("input", (evt: Event) => {
                const target = evt.target as HTMLInputElement;
                this.checkInputValidity(target);
                this.toggleButtonState();
            });
        });
    }

    public enableValidation(): void {
    this.setEventListeners();
    }

    public resetValidation(): void {
    this.inputList.forEach((input: HTMLInputElement) => {
        this.hideInputError(input);
    });
    this.toggleButtonState();
    }
}
 
    


