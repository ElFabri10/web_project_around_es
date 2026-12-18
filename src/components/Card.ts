import type { CardData } from "../utils/Types.js";

type HandleCardClick = (data: CardData) => void;
type HandleLikeClick = (_id: string, isLiked: boolean) => void;
type HandleDeleteClick = (card: Card) => void;

export class Card {
    private name: string;
    private link: string;
    private isLiked: boolean;
    private _id: string;
    private owner: string;
    private cardData: CardData;
    private templateSelector: string;
    private handleCardClick: HandleCardClick;
    private handleLikeClick: HandleLikeClick;
    private handleDeleteClick: HandleDeleteClick;

    private element!: HTMLElement;
    private imageElement!: HTMLImageElement;
    private likeButton!: HTMLButtonElement;
    private deleteButton!: HTMLButtonElement;

    constructor (cardData: CardData, templateSelector: string, handleCardClick: HandleCardClick,
handleLikeClick: HandleLikeClick, handleDeleteClick: HandleDeleteClick,){
    this.name = cardData.name;
    this.link = cardData.link;
    this.isLiked = cardData.isLiked;
    this._id = cardData._id;
    this.owner = cardData.owner;
    this.cardData = cardData;
    this.templateSelector = templateSelector;
    this.handleCardClick = handleCardClick;
    this.handleLikeClick = handleLikeClick;
    this.handleDeleteClick = handleDeleteClick;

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
    this.likeButton.classList.toggle("card__like-button_is-active", this.isLiked);
    this.deleteButton = this.element.querySelector(".card__delete-button") as HTMLButtonElement;

    titleElement.textContent = this.name;
    this.imageElement.src = this.link;
    this.imageElement.alt = this.name;
        

    this._setEventListeners();

    return this.element;
    }

    public setLikeState(isLiked: boolean): void {
        this.cardData.isLiked = isLiked;
        this.isLiked = isLiked;
        this.likeButton.classList.toggle("card__like-button_is-active", this.isLiked);
    }


    private _setEventListeners(): void {
    this.imageElement.addEventListener('click', () => {
    this.handleCardClick(this.cardData);
});

     this.likeButton.addEventListener('click', () => {
    this._handleLikeClick();
     });

     this.deleteButton.addEventListener('click', () => {
    this._handleDeleteClick();
     });
    }

    private _handleLikeClick(): void {
        this.handleLikeClick(this._id, this.isLiked);

    }

    private _handleDeleteClick(): void {
        this.handleDeleteClick(this);
    }

    public getId(): string {
    return this._id;
}

    public removeCard(): void {
    this.element.remove();
}

    public hideDeleteButton(): void {
        this.deleteButton.remove();
    }
    
     
}



