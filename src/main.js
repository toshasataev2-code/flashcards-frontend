import { normalizeApiUrl } from "./utils.js";
const apiInput = document.querySelector("#api-url");
const saveApiButton = document.querySelector("#save-api");
const questionInput = document.querySelector("#question");
const answerInput = document.querySelector("#answer");
const createButton = document.querySelector("#create-card");
const loadButton = document.querySelector("#load-cards");
const cardsContainer = document.querySelector("#cards");
const message = document.querySelector("#message");

const DEFAULT_API_URL = "http://127.0.0.1:8000";

let apiUrl = normalizeApiUrl(
    localStorage.getItem("apiUrl") || DEFAULT_API_URL
);

apiInput.value = apiUrl;

function showMessage(text) {
    message.textContent = text;
}

async function apiRequest(path, options = {}) {
    const response = await fetch(`${apiUrl}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.detail || `Ошибка: ${response.status}`);
    }

    return response.json();
}

saveApiButton.addEventListener("click", () => {
    const newUrl = normalizeApiUrl(apiInput.value);

    if (!newUrl) {
        showMessage("Введите адрес API");
        return;
    }

    apiUrl = newUrl;
    localStorage.setItem("apiUrl", apiUrl);
    showMessage("Адрес API сохранён!");
});

async function loadCards() {
    try {
        const cards = await apiRequest("/cards");
        cardsContainer.replaceChildren();

        cards.forEach((card) => {
            const cardElement = document.createElement("article");
            cardElement.className = "card";

            const question = document.createElement("p");
            question.textContent = `Вопрос: ${card.question}`;

            const answer = document.createElement("p");
            answer.textContent = `Ответ: ${card.answer}`;

            const editButton = document.createElement("button");
            editButton.textContent = "Изменить";
            editButton.addEventListener("click", () => editCard(card));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Удалить";
            deleteButton.addEventListener("click", () => deleteCard(card.id));

            const checkInput = document.createElement("input");
            checkInput.placeholder = "Твой ответ";

            const checkButton = document.createElement("button");
            checkButton.textContent = "Проверить";
            checkButton.addEventListener("click", () =>
                checkCard(card.id, checkInput.value)
            );

            cardElement.append(
                question,
                answer,
                editButton,
                deleteButton,
                checkInput,
                checkButton
            );

            cardsContainer.append(cardElement);
        });

        showMessage(`Загружено карточек: ${cards.length}`);
    } catch (error) {
        showMessage(`Не удалось загрузить карточки: ${error.message}`);
    }
}

async function createCard() {
    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    if (!question || !answer) {
        showMessage("Заполните оба поля");
        return;
    }

    try {
        await apiRequest("/cards", {
            method: "POST",
            body: JSON.stringify({ question, answer })
        });

        questionInput.value = "";
        answerInput.value = "";
        showMessage("Карточка создана!");
        await loadCards();
    } catch (error) {
        showMessage(`Ошибка создания: ${error.message}`);
    }
}

async function editCard(card) {
    const question = prompt("Новый вопрос:", card.question);
    if (question === null) return;

    const answer = prompt("Новый ответ:", card.answer);
    if (answer === null) return;

    if (!question.trim() || !answer.trim()) {
        showMessage("Вопрос и ответ не должны быть пустыми");
        return;
    }

    try {
        await apiRequest(`/cards/${card.id}`, {
            method: "PUT",
            body: JSON.stringify({
                question: question.trim(),
                answer: answer.trim()
            })
        });

        showMessage("Карточка обновлена!");
        await loadCards();
    } catch (error) {
        showMessage(`Ошибка изменения: ${error.message}`);
    }
}

async function deleteCard(id) {
    if (!confirm("Удалить эту карточку?")) return;

    try {
        await apiRequest(`/cards/${id}`, {
            method: "DELETE"
        });

        showMessage("Карточка удалена!");
        await loadCards();
    } catch (error) {
        showMessage(`Ошибка удаления: ${error.message}`);
    }
}

async function checkCard(id, answer) {
    try {
        const result = await apiRequest(`/cards/${id}/check`, {
            method: "POST",
            body: JSON.stringify({ answer })
        });

        showMessage(result.message);
    } catch (error) {
        showMessage(`Ошибка проверки: ${error.message}`);
    }
}

createButton.addEventListener("click", createCard);
loadButton.addEventListener("click", loadCards);
