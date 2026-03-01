let startY = 0;
let endY = 0;

const appPage = document.getElementById("appPage");

/* MOBILE TOUCH */
document.addEventListener("touchstart", (e) => {
    startY = e.touches[0].clientY;
});

document.addEventListener("touchend", (e) => {
    endY = e.changedTouches[0].clientY;
    handleSwipe();
});

/* DESKTOP MOUSE */
document.addEventListener("mousedown", (e) => {
    startY = e.clientY;
});

document.addEventListener("mouseup", (e) => {
    endY = e.clientY;
    handleSwipe();
});

/* SWIPE LOGIC */
function handleSwipe() {
    const distance = startY - endY;

    // Swipe UP
    if (distance > 50) {
        appPage.classList.add("active");
    }

    // Swipe DOWN
    if (distance < -50) {
        appPage.classList.remove("active");
    }
}


