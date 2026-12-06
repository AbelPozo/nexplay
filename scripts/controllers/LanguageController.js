export class LanguageController {

    constructor() {
        this.currentLanguage = localStorage.getItem("language") || "es";
        this.translations = {};
    }

    async LoadLanguage(language) {

        const response = await fetch("data/languages/" + language + ".json");
        this.translations = await response.json();

        this.currentLanguage = language;

        localStorage.setItem("language", language);

    }

    GetText(section, key) {

        return this.translations[section][key];

    }
}