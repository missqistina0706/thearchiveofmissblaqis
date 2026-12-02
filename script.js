document.addEventListener("DOMContentLoaded", () => {
    const decBtn = document.getElementById("btn-font-dec");
    const incBtn = document.getElementById("btn-font-inc");
    const contrastBtn = document.getElementById("btn-contrast");

    const minScale = 0.85;
    const maxScale = 1.3;
    const step = 0.05;

    let fontScale = parseFloat(localStorage.getItem("siteFontScale")) || 1;
    let highContrast = localStorage.getItem("siteHighContrast") === "true";

    function applyFontScale(scale) {
        fontScale = Math.min(maxScale, Math.max(minScale, Number(scale.toFixed(2))));
        document.documentElement.style.fontSize = `${fontScale * 100}%`;
        localStorage.setItem("siteFontScale", String(fontScale));
    }

    function applyContrast(enabled) {
        highContrast = Boolean(enabled);
        document.body.classList.toggle("high-contrast-mode", highContrast);
        localStorage.setItem("siteHighContrast", String(highContrast));
    }

    decBtn?.addEventListener("click", () => applyFontScale(fontScale - step));
    incBtn?.addEventListener("click", () => applyFontScale(fontScale + step));
    contrastBtn?.addEventListener("click", () => applyContrast(!highContrast));

    applyFontScale(fontScale);
    applyContrast(highContrast);
});

document.addEventListener("DOMContentLoaded", () => {
    const timeEl = document.getElementById("dclock-time");
    const dateEl = document.getElementById("dclock-date");
    const toggleBtn = document.getElementById("dclock-format-toggle");

    if (!timeEl || !dateEl) return;

    let use24Hour = false;

    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function pad2(num) {
        return String(num).padStart(2, "0");
    }

    function updateDigitalClock() {
        const now = new Date();
        const rawHours = now.getHours();
        const minutes = pad2(now.getMinutes());
        const seconds = pad2(now.getSeconds());

        if (use24Hour) {
            timeEl.textContent = `${pad2(rawHours)}:${minutes}:${seconds}`;
        } else {
            const period = rawHours >= 12 ? "PM" : "AM";
            const hours12 = pad2(rawHours % 12 || 12);
            timeEl.textContent = `${hours12}:${minutes}:${seconds} ${period}`;
        }

        const dayName = weekdays[now.getDay()];
        const dayNum = now.getDate();
        const monthName = months[now.getMonth()];
        const yearNum = now.getFullYear();
        dateEl.textContent = `${dayName}, ${dayNum} ${monthName} ${yearNum}`;
    }

    toggleBtn?.addEventListener("click", () => {
        use24Hour = !use24Hour;
        toggleBtn.textContent = use24Hour ? "24H" : "12H";
        updateDigitalClock();
    });

    updateDigitalClock();
    setInterval(updateDigitalClock, 1000);
});