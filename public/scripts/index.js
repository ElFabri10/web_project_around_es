import { Card } from "../components/Card.js";
import { Section } from "../components/Section.js";
import { PopupWithImage } from "../components/PopupWithImage.js";
import { PopupWithForm } from "../components/PopupWithForm.js";
import { UserInfo } from "../components/UserInfo.js";
import { FormValidator } from "../components/FormValidator.js";
import { defaultFormConfig } from "../utils/constants.js";
import { miApi } from "./Api.js";
import { PopupWithConfirmation } from "../components/PopupWithConfirmation.js";
let cardsSection;
const userInfo = new UserInfo({
    nameSelector: ".profile__title",
    jobSelector: ".profile__description",
    avatarSelector: ".profile__image"
});
let currentUserId;
async function init() {
    try {
        const [user, cards] = await Promise.all([miApi.getUserInfo(), miApi.getCards()]);
        currentUserId = user._id;
        userInfo.setUserInfo({ name: user.name, job: user.about });
        userInfo.setAvatar(user.avatar);
        cardsSection = new Section({
            items: cards,
            renderer: (item) => {
                cardsSection.addItem(createCard(item));
            },
        }, ".cards__list");
        cardsSection.renderItems();
    }
    catch (err) {
        console.error("Fallo al cargar datos iniciales:", err);
    }
}
init();
const imagePopup = new PopupWithImage("#image-popup");
function handleCardClick(data) {
    imagePopup.open(data);
}
function createCard(data) {
    const card = new Card(data, "#card-template", handleCardClick, (id, isLiked) => {
        miApi.cambiarEstado(id, isLiked).then((res) => {
            card.setLikeState(res.isLiked);
        }).catch(console.error);
    }, (cardToDelete) => {
        confirmPopup.setConfirmAction(() => {
            miApi.eliminarTarjeta(cardToDelete.getId()).then(() => {
                cardToDelete.removeCard();
                confirmPopup.close();
            }).catch(console.error);
        });
        confirmPopup.open();
    });
    const cardElement = card.generateCard();
    if (data.owner !== currentUserId) {
        card.hideDeleteButton();
    }
    return cardElement;
}
const editProfilePopup = new PopupWithForm("#edit-popup", (values) => {
    editProfilePopup.renderLoading(true);
    miApi.updateUserInfo(values["name"] ?? "", values["description"] ?? "").then((user) => {
        userInfo.setUserInfo({
            name: user.name,
            job: user.about,
        });
        editProfilePopup.close();
    }).catch(console.error).finally(() => editProfilePopup.renderLoading(false));
});
const newCardPopup = new PopupWithForm("#new-card-popup", (values) => {
    newCardPopup.renderLoading(true);
    miApi.addCard(values["place-name"] ?? "", values["link"] ?? "").then((card) => {
        cardsSection.addItem(createCard(card));
        newCardPopup.close();
    }).catch(console.error).finally(() => newCardPopup.renderLoading(false));
});
const avatarPopup = new PopupWithForm("#avatar-popup", (values) => {
    avatarPopup.renderLoading(true);
    miApi.actualizarAvatar(values["avatar"] ?? "").then((user) => {
        userInfo.setAvatar(user.avatar);
        avatarPopup.close();
    }).catch(console.error).finally(() => avatarPopup.renderLoading(false));
});
const editProfileForm = document.querySelector("#edit-profile-form");
const newCardForm = document.querySelector("#new-card-form");
if (!editProfileForm || !newCardForm) {
    throw new Error("No se encontraron los formularios");
}
const editProfileValidator = new FormValidator(defaultFormConfig, editProfileForm);
const newCardValidator = new FormValidator(defaultFormConfig, newCardForm);
const confirmPopup = new PopupWithConfirmation("#confirmation-popup");
confirmPopup.setEventListeners();
imagePopup.setEventListeners();
editProfilePopup.setEventListeners();
newCardPopup.setEventListeners();
editProfileValidator.enableValidation();
newCardValidator.enableValidation();
const editButton = document.querySelector(".profile__edit-button");
const addButton = document.querySelector(".profile__add-button");
const nameInput = document.querySelector("#profile-name");
const jobInput = document.querySelector("#profile-description");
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
const avatarForm = document.querySelector("#avatar-form");
if (!avatarForm) {
    throw new Error("No se encontraron el formulario del avatar");
}
const avatarValidator = new FormValidator(defaultFormConfig, avatarForm);
avatarValidator.enableValidation();
const avatarEditButton = document.querySelector(".profile__avatar-edit");
avatarEditButton?.addEventListener("click", () => {
    avatarValidator.resetValidation();
    avatarPopup.open();
});
avatarPopup.setEventListeners();
//# sourceMappingURL=index.js.map