const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

let message = "";

if (hour < 12) {
    message = "🌅 Good Morning!";
} else if (hour < 18) {
    message = "☀️ Good Afternoon!";
} else {
    message = "🌙 Good Evening!";
}

greeting.textContent = message;

const button = document.querySelector("button");
const colorInput = document.getElementById("colorInput");

button.addEventListener("click", () => {
    const color = colorInput.value.trim();

    if (color === "") {
        alert("Please enter a color name or hex code!");
        return;
    }

    document.body.style.backgroundColor = color;
});
