const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        toggleBtn.textContent = "☀️ Light Mode";
    } else {
        toggleBtn.textContent = "🌙 Dark Mode";
    }
});





// // Get the button from HTML
// let toggleBtn = document.getElementById("themeToggle");

// document → The whole HTML page.

// getElementById() → Finds an element by its id.
//<button id="themeToggle">Dark Mode</button>

// toggleBtn → Stores the button so we can use it later.