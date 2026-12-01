import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    open(data) {
        const image = this.popupElement.querySelector(".popup__image");
        const caption = this.popupElement.querySelector(".popup__caption");
        if (image && caption && data) {
            image.src = data.link;
            image.alt = data.name;
            caption.textContent = data.name;
        }
        super.open();
    }
}
//# sourceMappingURL=PopupWithImage.js.map