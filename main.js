let counter = 0;

const counterDisplay = document.getElementById("counter");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

incrementBtn.addEventListener("click", () => {
    counter++;
    updateCounter();
});

decrementBtn.addEventListener("click", () => {
    counter--;
    updateCounter();
});

resetBtn.addEventListener("click", () => {
    counter = 0;
    updateCounter();
});

function updateCounter() {
    counterDisplay.textContent = counter;
}
