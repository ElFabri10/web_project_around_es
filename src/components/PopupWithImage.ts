import{Popup} from "./Popup.js";
import type{ CardData } from "../utils/Types.js";

export class PopupWithImage extends Popup{
    public open(data?: CardData): void {
        const image = this.popupElement.querySelector<HTMLImageElement>(".popup__image");
        const caption = this.popupElement.querySelector<HTMLElement>(".popup__caption");

        if(image && caption && data){
            image.src = data.link;
            image.alt = data.name;
            caption.textContent = data.name;   
           
        }
        super.open(); 
    }
}