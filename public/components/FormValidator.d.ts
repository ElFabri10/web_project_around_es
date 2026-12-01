import { defaultFormConfig } from "../utils/constants.js";
type FormConfig = typeof defaultFormConfig;
export declare class FormValidator {
    private config;
    private formElement;
    private inputList;
    private submitButton;
    constructor(config: FormConfig, formElement: HTMLFormElement);
    private hideInputError;
    private checkInputValidity;
    private toggleButtonState;
    private setEventListeners;
    enableValidation(): void;
    resetValidation(): void;
}
export {};
//# sourceMappingURL=FormValidator.d.ts.map