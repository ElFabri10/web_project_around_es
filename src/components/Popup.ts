export class Popup {
    protected popupElement: HTMLElement;

    constructor(popupSelector: string){
        const popup = document.querySelector<HTMLElement>(popupSelector);

        if (popup){
            this.popupElement = popup;
        }  else {
    throw new Error(`No se encontró el popup: ${popupSelector}`);
        }
    }

    public open(): void{
        this.popupElement.classList.add("popup_is-opened");
        document.addEventListener("keydown", this.handleEscClose);
    } 

    public close(): void{
        this.popupElement.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this.handleEscClose);
    }

    private handleEscClose = (evt: KeyboardEvent): void =>{

        if(evt.key === "Escape"){
            this.close();
        }
    };

    public setEventListeners(): void {
        const closeButton = this.popupElement.querySelector<HTMLButtonElement>(".popup__close");
        closeButton?.addEventListener("click", () => {
            this.close();
        });

        this.popupElement.addEventListener("click", (evt: MouseEvent) => {
            if(evt.target === evt.currentTarget){
                this.close();
            }
        });
    } 
}