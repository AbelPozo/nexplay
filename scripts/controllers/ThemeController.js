export class ThemeController {

    constructor() {
        this.isDarkMode = localStorage.getItem("theme") === "dark";

        if (this.isDarkMode) {
            document.body.classList.add("dark-mode");
        }
    }

    ToggleTheme() {

        this.isDarkMode = !this.isDarkMode;

        if (this.isDarkMode) {
            document.body.classList.add("dark-mode");
            localStorage.setItem("theme", "dark");
        } else {
            document.body.classList.remove("dark-mode");
            localStorage.setItem("theme", "light");
        }

    }
}