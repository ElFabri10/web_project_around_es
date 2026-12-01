export declare class Card {
    private name;
    private link;
    private templateSelector;
    private handleCardClick;
    private element;
    private imageElement;
    private likeButton;
    private deleteButton;
    constructor(cardData: CardData, templateSelector: string, handleCardClick: (data: CardData) => void);
    private _getTemplate;
    generateCard(): HTMLElement;
    private _setEventListeners;
    private _handleLikeClick;
    private _handleDeleteClick;
}
export interface CardData {
    name: string;
    link: string;
}
//# sourceMappingURL=Card.d.ts.map