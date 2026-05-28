const toggleButton =
    document.getElementById("themeToggle");

toggleButton.addEventListener("click", () => {

    const html =
        document.documentElement;

    const currentTheme =
        html.getAttribute("data-theme");

    if (currentTheme === "light") {

        html.setAttribute("data-theme", "dark");

        toggleButton.textContent = "☀️";

    } else {

        html.setAttribute("data-theme", "light");

        toggleButton.textContent = "🌙";
    }
});