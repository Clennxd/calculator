const result = document.getElementById("result");
const buttons = document.querySelectorAll(".buttons button");
const historyBox = document.getElementById("history");
const toggleHistory = document.getElementById("toggleHistory");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    if (button.classList.contains("clear")) {
      result.value = "";
    } else if (button.classList.contains("delete")) {
      result.value = result.value.slice(0, -1);
    } else if (button.classList.contains("equal")) {
      calculate();
    } else {
      result.value += button.getAttribute("data-value");
    }
  });
});

function calculate() {
  try {
    let expression = result.value;
    let calculated = Function('"use strict";return (' + expression + ')')();
    calculated = parseFloat(calculated.toFixed(10));

    addHistory(expression + " = " + calculated);
    result.value = calculated;
  } catch {
    result.value = "Error";
  }
}

function addHistory(text) {
  const div = document.createElement("div");
  div.textContent = text;
  historyBox.prepend(div);
}

toggleHistory.addEventListener("click", () => {
  historyBox.classList.toggle("hidden");
});

/* Keyboard & Numpad */
document.addEventListener("keydown", function(e) {
  const key = e.key;

  if (!isNaN(key) || ["+", "-", "*", "/", ".", "%"].includes(key)) {
    result.value += key;
  }

  if (key === "Enter") calculate();
  if (key === "Backspace") result.value = result.value.slice(0, -1);
  if (key === "Escape") result.value = "";
});
