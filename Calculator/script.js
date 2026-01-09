const display = document.getElementById("display");

let currentValue = "";
let previousValue = "";
let operator = null;

function appendNumber(number) {
  if (number === "." && currentValue.includes(".")) return;
  currentValue += number;
  updateDisplay();
}

function chooseOperator(op) {
  if (currentValue === "") return;
  if (previousValue !== "") calculate();
  operator = op;
  previousValue = currentValue;
  currentValue = "";
}

function calculate() {
  let result;
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);

  if (isNaN(prev) || isNaN(current)) return;

  switch (operator) {
    case "+": result = prev + current; break;
    case "-": result = prev - current; break;
    case "*": result = prev * current; break;
    case "/": result = prev / current; break;
    default: return;
  }

  currentValue = result.toString();
  operator = null;
  previousValue = "";
  updateDisplay();
}

function clearAll() {
  currentValue = "";
  previousValue = "";
  operator = null;
  updateDisplay();
}

function deleteLast() {
  currentValue = currentValue.slice(0, -1);
  updateDisplay();
}

function updateDisplay() {
  display.value = currentValue || "0";
}

/* Keyboard Support */
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || e.key === ".") appendNumber(e.key);
  else if ("+-*/".includes(e.key)) chooseOperator(e.key);
  else if (e.key === "Enter") calculate();
  else if (e.key === "Backspace") deleteLast();
  else if (e.key === "Escape") clearAll();
});
