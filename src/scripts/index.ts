import { Card } from "../components/Card.js";
import type { CardData } from "../components/Card.js";
import { Section } from "../components/Section.js";
import { PopupWithImage } from "../components/PopupWithImage.js";
import { PopupWithForm } from "../components/PopupWithForm.js";
import { UserInfo } from "../components/UserInfo.js";
import { FormValidator } from "../components/FormValidator.js";
import { defaultFormConfig } from "../utils/constants.js";


const initialCards: CardData[] = [
     {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },

];


const userInfo = new UserInfo({
    nameSelector: ".profile__title",
    jobSelector: ".profile__description",
});

const imagePopup = new PopupWithImage("#image-popup");

function handleCardClick(data: CardData): void {
    imagePopup.open(data);
}

function createCard(data: CardData): HTMLElement {
    const card = new Card(data, "#card-template", handleCardClick);
    return card.generateCard();
}

const cardsSection = new Section<CardData>(
    {
        items: initialCards,
        renderer: (item: CardData) => {
            cardsSection.addItem(createCard(item));
        },
    },
    ".cards__list"
);

const editProfilePopup = new PopupWithForm("#edit-popup", (values) => {
    userInfo.setUserInfo({
        name: values["name"] ?? "",
        job: values["description"] ?? "",
    });
    editProfilePopup.close();
});

const newCardPopup = new PopupWithForm("#new-card-popup", (values) => {
    cardsSection.addItem(
        createCard({
            name: values["place-name"] ?? "",
            link: values["link"] ?? "",
        })
    );
    newCardPopup.close();
});


const editProfileForm = document.querySelector<HTMLFormElement>("#edit-profile-form");
const newCardForm = document.querySelector<HTMLFormElement>("#new-card-form");

if (!editProfileForm || !newCardForm) {
    throw new Error("No se encontraron los formularios");
}

const editProfileValidator = new FormValidator(defaultFormConfig, editProfileForm);
const newCardValidator = new FormValidator(defaultFormConfig, newCardForm);


imagePopup.setEventListeners();
editProfilePopup.setEventListeners();
newCardPopup.setEventListeners();

editProfileValidator.enableValidation();
newCardValidator.enableValidation();

cardsSection.renderItems();


const editButton = document.querySelector<HTMLButtonElement>(".profile__edit-button");
const addButton = document.querySelector<HTMLButtonElement>(".profile__add-button");
const nameInput = document.querySelector<HTMLInputElement>("#profile-name");
const jobInput = document.querySelector<HTMLInputElement>("#profile-description");

editButton?.addEventListener("click", () => {
    const current = userInfo.getUserInfo();
    if (nameInput && jobInput) {
        nameInput.value = current.name;
        jobInput.value = current.job;
    }
    editProfileValidator.resetValidation();
    editProfilePopup.open();
});

addButton?.addEventListener("click", () => {
    newCardValidator.resetValidation();
    newCardPopup.open();
});