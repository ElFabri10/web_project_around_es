export class Popup {
    popupElement;
    constructor(popupSelector) {
        const popup = document.querySelector(popupSelector);
        if (popup) {
            this.popupElement = popup;
        }
        else {
            throw new Error(`No se encontró el popup: ${popupSelector}`);
        }
    }
    open() {
        this.popupElement.classList.add("popup_is-opened");
        document.addEventListener("keydown", this.handleEscClose);
    }
    close() {
        this.popupElement.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this.handleEscClose);
    }
    handleEscClose = (evt) => {
        if (evt.key === "Escape") {
            this.close();
        }
    };
    setEventListeners() {
        const closeButton = this.popupElement.querySelector(".popup__close");
        closeButton?.addEventListener("click", () => {
            this.close();
        });
        this.popupElement.addEventListener("click", (evt) => {
            if (evt.target === evt.currentTarget) {
                this.close();
            }
        });
    }
}
//# sourceMappingURL=Popup.js.map