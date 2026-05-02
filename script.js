const button = document.getElementById("btn");
const input = document.querySelector("input[type=text]");
const square = document.getElementById("square");
const circle = document.getElementById("circle");
const inputRange = document.querySelector("input[type=range]");

const ebtn = document.getElementById("e_btn");

button.addEventListener("click", () => {
    const color = input.value.trim();
    if (color) {
        square.style.backgroundColor = color;
    }
});

ebtn.style.display = "none";

inputRange.addEventListener("input", (e) => {
    const value = e.target.value;
    circle.style.width = value + "%";
    circle.style.height = value + "%";
});
