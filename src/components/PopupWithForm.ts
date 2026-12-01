import{Popup} from "./Popup.js";

type HandleFormSubmit = (datos: Record<string, string>) => void;

export class PopupWithForm extends Popup{
    private handleFormSubmit: HandleFormSubmit;

    constructor(popupSelector: string, handleFormSubmit: HandleFormSubmit){
        super(popupSelector);
        this.handleFormSubmit = handleFormSubmit;
    }

    private getInputValues(): Record<string, string>{
        const inputs = this.popupElement.querySelectorAll<HTMLInputElement>(".popup__input");
        const values: Record<string, string> = {};

        inputs.forEach((input: HTMLInputElement ) => {
            values[input.name] = input.value;
        });

        return values;
    }

    public setEventListeners():void{
        super.setEventListeners();

        const form = this.popupElement.querySelector<HTMLFormElement>(".popup__form");

        form?.addEventListener("submit", (evt: SubmitEvent) => {
            evt.preventDefault();
            this.handleFormSubmit(this.getInputValues())
        });
    };

    public close(): void {
        super.close();

        const form = this.popupElement.querySelector<HTMLFormElement>(".popup__form");
         form?.reset();
    };
}