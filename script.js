// Варіант 6: picture, name, city, country, postcode
const API_URL = "https://randomuser.me/api/?results=5";

const button = document.getElementById("btn-download");
const statusText = document.getElementById("status");
const usersBox = document.getElementById("users");

function getUsers() {
    return fetch(API_URL)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`сервер відповів ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            // при перевищенні ліміту API повертає { error: "..." } без results
            if (!data.results) {
                throw new Error(data.error || "немає даних");
            }
            return data.results;
        });
}

function addRow(card, label, value) {
    const p = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = `${label}: `;
    p.append(strong, String(value));
    card.appendChild(p);
}

function createCard(user) {
    const card = document.createElement("div");
    card.className = "card";

    const fullName = `${user.name.first} ${user.name.last}`;

    const img = document.createElement("img");
    img.src = user.picture.large;
    img.alt = fullName;
    card.appendChild(img);

    addRow(card, "Name", fullName);
    addRow(card, "City", user.location.city);
    addRow(card, "Country", user.location.country);
    addRow(card, "Postcode", user.location.postcode);

    return card;
}

button.addEventListener("click", () => {
    button.disabled = true;
    statusText.className = "";
    statusText.textContent = "Завантаження...";

    getUsers()
        .then((users) => {
            usersBox.replaceChildren(...users.map(createCard));
            statusText.className = "success";
            statusText.textContent = "Успішно!";
        })
        .catch((error) => {
            usersBox.replaceChildren();
            statusText.className = "error";
            statusText.textContent = `Помилка: ${error.message}`;
        })
        .finally(() => {
            button.disabled = false;
        });
});
