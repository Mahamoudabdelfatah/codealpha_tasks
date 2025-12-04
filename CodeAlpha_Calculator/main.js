const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn, .operator");
const equals = document.getElementById("equals");
const clear = document.getElementById("clear");

// Add numbers and operators to display
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    display.value += btn.dataset.value;
  });
});

// "=" Calculate result
equals.addEventListener("click", () => {
  try {
    display.value = eval(display.value);
  } catch (e) {
    display.value = "Error";
  }
});

// "C" Clear display
clear.addEventListener("click", () => {
  display.value = "";
});

// BONUS → Keyboard Support
document.addEventListener("keydown", e => {
  const keys = "0123456789+-*/.";
  if (keys.includes(e.key)) display.value += e.key;
  if (e.key === "Enter") display.value = eval(display.value);
  if (e.key === "Backspace") display.value = display.value.slice(0, -1);
  if (e.key === "Escape") display.value = "";
});
