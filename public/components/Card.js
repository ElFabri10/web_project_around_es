export class Card {
    name;
    link;
    isLiked;
    _id;
    owner;
    cardData;
    templateSelector;
    handleCardClick;
    handleLikeClick;
    handleDeleteClick;
    element;
    imageElement;
    likeButton;
    deleteButton;
    constructor(cardData, templateSelector, handleCardClick, handleLikeClick, handleDeleteClick) {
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
    _getTemplate() {
        const template = document.querySelector(this.templateSelector);
        const clone = template.content.querySelector(".card").cloneNode(true);
        return clone;
    }
    generateCard() {
        this.element = this._getTemplate();
        const titleElement = this.element.querySelector(".card__title");
        this.imageElement = this.element.querySelector(".card__image");
        this.likeButton = this.element.querySelector(".card__like-button");
        this.likeButton.classList.toggle("card__like-button_is-active", this.isLiked);
        this.deleteButton = this.element.querySelector(".card__delete-button");
        titleElement.textContent = this.name;
        this.imageElement.src = this.link;
        this.imageElement.alt = this.name;
        this._setEventListeners();
        return this.element;
    }
    setLikeState(isLiked) {
        this.cardData.isLiked = isLiked;
        this.isLiked = isLiked;
        this.likeButton.classList.toggle("card__like-button_is-active", this.isLiked);
    }
    _setEventListeners() {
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
    _handleLikeClick() {
        this.handleLikeClick(this._id, this.isLiked);
    }
    _handleDeleteClick() {
        this.handleDeleteClick(this);
    }
    getId() {
        return this._id;
    }
    removeCard() {
        this.element.remove();
    }
    hideDeleteButton() {
        this.deleteButton.remove();
    }
}
//# sourceMappingURL=Card.js.map