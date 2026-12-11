const htmlEl = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
const saved = localStorage.getItem("theme") || "light";
htmlEl.setAttribute("data-bs-theme", saved);
themeBtn.textContent = saved === "dark" ? "Light Mode" : "Dark Mode";
themeBtn.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-bs-theme");
    let next;
    if (current === "light") {
        next = "dark";
        themeBtn.textContent = "Light Mode";
    } else {
        next = "light";
        themeBtn.textContent = "Dark Mode";
    }
    htmlEl.setAttribute("data-bs-theme", next);
    localStorage.setItem("theme", next);
});

