(function () {
    try {
        if (localStorage.getItem("theme") === "dark") {
            document.documentElement.classList.add("dark");
        }
    } catch (e) {}
})();

document.addEventListener("DOMContentLoaded", () => {
    const holder = document.querySelector(".btns");
    if (!holder) return;

    const btn = document.createElement("button");
    btn.className = "theme-btn";
    btn.setAttribute("aria-label", "تبديل الوضع الليلي");
    holder.appendChild(btn);

    function updateIcon() {
        const isDark = document.documentElement.classList.contains("dark");
        btn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
    updateIcon();

    btn.addEventListener("click", () => {
        const isDark = document.documentElement.classList.toggle("dark");
        try {
            localStorage.setItem("theme", isDark ? "dark" : "light");
        } catch (e) {}
        updateIcon();
    });
});