import type { CardData } from "../utils/Types.js";
type HandleCardClick = (data: CardData) => void;
type HandleLikeClick = (_id: string, isLiked: boolean) => void;
type HandleDeleteClick = (card: Card) => void;
export declare class Card {
    private name;
    private link;
    private isLiked;
    private _id;
    private owner;
    private cardData;
    private templateSelector;
    private handleCardClick;
    private handleLikeClick;
    private handleDeleteClick;
    private element;
    private imageElement;
    private likeButton;
    private deleteButton;
    constructor(cardData: CardData, templateSelector: string, handleCardClick: HandleCardClick, handleLikeClick: HandleLikeClick, handleDeleteClick: HandleDeleteClick);
    private _getTemplate;
    generateCard(): HTMLElement;
    setLikeState(isLiked: boolean): void;
    private _setEventListeners;
    private _handleLikeClick;
    private _handleDeleteClick;
    getId(): string;
    removeCard(): void;
    hideDeleteButton(): void;
}
export {};
//# sourceMappingURL=Card.d.ts.map