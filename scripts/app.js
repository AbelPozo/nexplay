import { CatalogController } from "./controllers/CatalogController.js";
import { SubscriptionController } from "./controllers/SubscriptionController.js";
import { ThemeController } from "./controllers/ThemeController.js";
import { LanguageController } from "./controllers/LanguageController.js";

const catalogController = new CatalogController();
const subscriptionController = new SubscriptionController();
const themeController = new ThemeController();
const languageController = new LanguageController();

async function InitializeApp() {

    await languageController.LoadLanguage(languageController.currentLanguage);

    ApplyTranslations();

    if (document.getElementById("featuredGames") ||
        document.getElementById("catalogGames")) {

        await catalogController.LoadCatalog();

        if (document.getElementById("featuredGames")) {

            ShowFeaturedGames();
            ShowFeaturedMovies();
            ShowFeaturedSeries();

        }

        if (document.getElementById("catalogGames")) {

            ShowCatalogGames();
            ShowCatalogMovies();
            ShowCatalogSeries();

        }

    }

    if (document.getElementById("subscriptionPlans")) {

        await subscriptionController.LoadSubscriptions();
        ShowSubscriptions();

    }

    if (document.getElementById("contactForm")) {
        InitializeContactForm();
    }

}

function ApplyTranslations() {

    const elements = document.getElementsByTagName("*");

    for (let element of elements) {

        if (element.hasAttribute("data-i18n")) {

            const keys = element.getAttribute("data-i18n").split(".");

            element.textContent = languageController.GetText(keys[0], keys[1]);

        }

    }

    document.documentElement.lang = languageController.currentLanguage;

    UpdateThemeButton();

}

function UpdateThemeButton() {

    const themeButton = document.getElementById("themeButton");

    if (themeController.isDarkMode) {
        themeButton.textContent = languageController.GetText("header", "lightTheme");
    } else {
        themeButton.textContent = languageController.GetText("header", "theme");
    }

}

async function ChangeLanguage() {

    let language;

    if (languageController.currentLanguage === "es") {
        language = "en";
    } else {
        language = "es";
    }

    await languageController.LoadLanguage(language);

    ApplyTranslations();

    if (document.getElementById("featuredGames")) {

        ShowFeaturedGames();
        ShowFeaturedMovies();
        ShowFeaturedSeries();

    }

    if (document.getElementById("catalogGames")) {

        ShowCatalogGames();
        ShowCatalogMovies();
        ShowCatalogSeries();

    }

    if (document.getElementById("subscriptionPlans")) {
        ShowSubscriptions();
    }

}

function ShowFeaturedGames() {

    const container = document.getElementById("featuredGames");

    while (container.children.length > 1) {
        container.removeChild(container.lastChild);
    }

    const games = catalogController.games.filter(game => game.featured);

    games.forEach(game => {

        const translation = languageController.GetText(
            "games",
            game.id.toString()
        );

        container.innerHTML += `
            <div class="content-card">
                <img src="resources/images/${game.image}" alt="${game.title}">
                <h4>${game.title}</h4>
                <p>${translation.description}</p>
                <span>${translation.genre}</span>
            </div>
        `;

    });

}

function ShowFeaturedMovies() {

    const container = document.getElementById("featuredMovies");

    while (container.children.length > 1) {
        container.removeChild(container.lastChild);
    }

    const movies = catalogController.movies.filter(movie => movie.featured);

    movies.forEach(movie => {

        const translation = languageController.GetText(
            "movies",
            movie.id.toString()
        );

        container.innerHTML += `
            <div class="content-card">
                <img src="resources/images/${movie.image}" alt="${movie.title}">
                <h4>${movie.title}</h4>
                <p>${translation.description}</p>
                <span>${translation.genre} | ${movie.year}</span>
            </div>
        `;

    });

}

function ShowFeaturedSeries() {

    const container = document.getElementById("featuredSeries");

    while (container.children.length > 1) {
        container.removeChild(container.lastChild);
    }

    const series = catalogController.series.filter(item => item.featured);

    series.forEach(item => {

        const translation = languageController.GetText(
            "series",
            item.id.toString()
        );

        container.innerHTML += `
            <div class="content-card">
                <img src="resources/images/${item.image}" alt="${item.title}">
                <h4>${item.title}</h4>
                <p>${translation.description}</p>
                <span>${translation.genre} | ${item.year}</span>
            </div>
        `;

    });

}

function ShowCatalogGames() {

    const container = document.getElementById("catalogGames");

    while (container.children.length > 1) {
        container.removeChild(container.lastChild);
    }

    catalogController.games.forEach(game => {

        const translation = languageController.GetText(
            "games",
            game.id.toString()
        );

        container.innerHTML += `
            <div class="content-card">
                <img src="resources/images/${game.image}" alt="${game.title}">
                <h4>${game.title}</h4>
                <p>${translation.description}</p>
                <span>${translation.genre} | ${game.platform}</span>
            </div>
        `;

    });

}

function ShowCatalogMovies() {

    const container = document.getElementById("catalogMovies");

    while (container.children.length > 1) {
        container.removeChild(container.lastChild);
    }

    catalogController.movies.forEach(movie => {

        const translation = languageController.GetText(
            "movies",
            movie.id.toString()
        );

        container.innerHTML += `
            <div class="content-card">
                <img src="resources/images/${movie.image}" alt="${movie.title}">
                <h4>${movie.title}</h4>
                <p>${translation.description}</p>
                <span>${translation.genre} | ${movie.year}</span>
            </div>
        `;

    });

}

function ShowCatalogSeries() {

    const container = document.getElementById("catalogSeries");

    while (container.children.length > 1) {
        container.removeChild(container.lastChild);
    }

    catalogController.series.forEach(item => {

        const translation = languageController.GetText(
            "series",
            item.id.toString()
        );

        container.innerHTML += `
            <div class="content-card">
                <img src="resources/images/${item.image}" alt="${item.title}">
                <h4>${item.title}</h4>
                <p>${translation.description}</p>
                <span>${translation.genre} | ${item.year}</span>
            </div>
        `;

    });

}

function ShowSubscriptions() {

    const container = document.getElementById("subscriptionPlans");

    container.innerHTML = "";

    subscriptionController.subscriptions.forEach(subscription => {

        const translation = languageController.GetText(
            "subscriptions",
            subscription.id.toString()
        );

        let features = "";

        translation.features.forEach(feature => {
            features += `<li>${feature}</li>`;
        });

        let recommended = "";

        if (subscription.recommended) {
            recommended = `<span class="recommended">${languageController.GetText("pricing", "recommended")}</span>`;
        }

        container.innerHTML += `
            <div class="subscription-card">
                ${recommended}
                <h3>${translation.name}</h3>
                <p>${translation.description}</p>
                <h4>${subscription.price.toFixed(2)} € / ${languageController.GetText("pricing", "monthly")}</h4>
                <ul>
                    ${features}
                </ul>
                <button class="planButton" data-subscription-id="${subscription.id}">
                    ${languageController.GetText("pricing", "subscribe")}
                </button>
            </div>
        `;

    });

    const planButtons = container.querySelectorAll(".planButton");

    planButtons.forEach(button => {

        button.addEventListener("click", () => {

            const id = Number(button.getAttribute("data-subscription-id"));

            OpenPaymentModal(id);

        });

    });

}

function OpenPaymentModal(id) {

    subscriptionController.SelectSubscription(id);

    const subscription = subscriptionController.selectedSubscription;

    const translation = languageController.GetText(
        "subscriptions",
        subscription.id.toString()
    );

    const selectedPlan = document.getElementById("selectedPlan");

    selectedPlan.textContent = `${translation.name} - ${subscription.price.toFixed(2)} € / ${languageController.GetText("pricing", "monthly")}`;

    document.getElementById("paymentModal").classList.remove("hidden");

}

function ClosePaymentModal() {

    document.getElementById("paymentModal").classList.add("hidden");

    document.getElementById("paymentForm").reset();

}

function InitializeContactForm() {

    document.getElementById("contactForm").addEventListener("submit", event => {

        event.preventDefault();

        if (languageController.currentLanguage === "es") {
            alert("¡Tu mensaje se ha enviado correctamente!");
        } else {
            alert("Your message has been sent successfully!");
        }

        document.getElementById("contactForm").reset();

    });

}

document.getElementById("themeButton").addEventListener("click", () => {
    themeController.ToggleTheme();
    UpdateThemeButton();
});

document.getElementById("languageButton").addEventListener("click", ChangeLanguage);

const subscribeButton = document.getElementById("subscribeButton");

if (subscribeButton) {

    subscribeButton.addEventListener("click", () => {
        document.getElementById("subscriptions").scrollIntoView();
    });

}

const cancelPayment = document.getElementById("cancelPayment");

if (cancelPayment) {
    cancelPayment.addEventListener("click", ClosePaymentModal);
}

const paymentForm = document.getElementById("paymentForm");

if (paymentForm) {

    paymentForm.addEventListener("submit", event => {

        event.preventDefault();

        alert(languageController.GetText("payment", "success"));

        ClosePaymentModal();

    });

}

InitializeApp();