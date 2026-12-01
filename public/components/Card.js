export class Card {
    name;
    link;
    templateSelector;
    handleCardClick;
    element;
    imageElement;
    likeButton;
    deleteButton;
    constructor(cardData, templateSelector, handleCardClick) {
        this.name = cardData.name;
        this.link = cardData.link;
        this.templateSelector = templateSelector;
        this.handleCardClick = handleCardClick;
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
        this.deleteButton = this.element.querySelector(".card__delete-button");
        titleElement.textContent = this.name;
        this.imageElement.src = this.link;
        this.imageElement.alt = this.name;
        this._setEventListeners();
        return this.element;
    }
    _setEventListeners() {
        this.imageElement.addEventListener('click', () => {
            this.handleCardClick({ name: this.name, link: this.link });
        });
        this.likeButton.addEventListener('click', () => {
            this._handleLikeClick();
        });
        this.deleteButton.addEventListener('click', () => {
            this._handleDeleteClick();
        });
    }
    _handleLikeClick() {
        this.likeButton.classList.toggle("card__like-button_is-active");
    }
    _handleDeleteClick() {
        this.element.remove();
    }
}
//# sourceMappingURL=Card.js.map