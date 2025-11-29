const words = ["Web Developer", "Machine Learning Enthusiast", "Front-End Designer"];
let i = 0;
let j = 0;
let currentWord = [];
let isDeleting = false;
let speed = 200;

function type() {
    const typingElement = document.getElementById("typing");
    if (i >= words.length) i = 0;

    const fullWord = words[i];

    if (isDeleting) {
        currentWord = fullWord.substring(0, currentWord.length - 1);
    } else {
        currentWord = fullWord.substring(0, currentWord.length + 1);
    }

    typingElement.textContent = currentWord;

    if (!isDeleting && currentWord === fullWord) {
        isDeleting = true;
        speed = 1000;
    } else if (isDeleting && currentWord === "") {
        isDeleting = false;
        i++;
        speed = 200;
    } else {
        speed = isDeleting ? 100 : 200;
    }

    setTimeout(type, speed);
}

document.addEventListener("DOMContentLoaded", () => {
    type();
});
