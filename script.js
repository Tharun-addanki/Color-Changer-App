let colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple",
    "orange", "pink", "cyan", "black", "gold"
];

let button = document.getElementById("btn");
let colorName = document.getElementById("colorName");

button.addEventListener("click", changeColor);

function changeColor() {

    let randomIndex = Math.floor(Math.random() * colors.length);

    let selectedColor = colors[randomIndex];

    document.body.style.backgroundColor = selectedColor;

    colorName.textContent = selectedColor;

    colorName.style.color = selectedColor;

}