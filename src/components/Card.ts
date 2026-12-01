type HandleCardClick = (data: CardData) => void;

export class Card {
    private name: string;
    private link: string;
    private templateSelector: string;
    private handleCardClick: HandleCardClick;

    private element!: HTMLElement;
    private imageElement!: HTMLImageElement;
    private likeButton!: HTMLButtonElement;
    private deleteButton!: HTMLButtonElement;

    constructor (cardData: CardData, templateSelector: string, handleCardClick: (data: CardData) => void){
    this.name = cardData.name;
    this.link = cardData.link;
    this.templateSelector = templateSelector;
    this.handleCardClick = handleCardClick;

    }

    private _getTemplate(): HTMLElement {
    const template = document.querySelector(this.templateSelector) as HTMLTemplateElement;
    const clone = template.content.querySelector(".card")!.cloneNode(true) as HTMLElement;
    return clone;
    }

    public generateCard(): HTMLElement {
    this.element = this._getTemplate();
    
    const titleElement = this.element.querySelector(".card__title") as HTMLElement;
    this.imageElement = this.element.querySelector(".card__image") as HTMLImageElement;
    this.likeButton = this.element.querySelector(".card__like-button") as HTMLButtonElement;
    this.deleteButton = this.element.querySelector(".card__delete-button") as HTMLButtonElement;

    titleElement.textContent = this.name;
    this.imageElement.src = this.link;
    this.imageElement.alt = this.name;
    

    this._setEventListeners();

    return this.element;
    }

    private _setEventListeners(): void {
    this.imageElement.addEventListener('click', () => {
    this.handleCardClick({name: this.name, link: this.link});
     });

     this.likeButton.addEventListener('click', () => {
    this._handleLikeClick();
     });

     this.deleteButton.addEventListener('click', () => {
    this._handleDeleteClick();
     });
    }

    private _handleLikeClick(): void {
        this.likeButton.classList.toggle("card__like-button_is-active");
    }

    private _handleDeleteClick(): void {
        this.element.remove();
    }
    
     
}

export interface CardData{
    name: string;
    link: string;
}

