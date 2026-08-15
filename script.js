const display = document.getElementById("display");

let current = "0";
let previous = null;
let operator = null;
let justEvaluated = false;

function updateDisplay() {
  display.value = current;
}

function inputDigit(digit) {
  if (current === "0" || justEvaluated) {
    current = digit;
    justEvaluated = false;
  } else {
    current += digit;
  }
  updateDisplay();
}

function inputDot() {
  if (justEvaluated) {
    current = "0";
    justEvaluated = false;
  }
  if (!current.includes(".")) {
    current += ".";
  }
  updateDisplay();
}

function chooseOperator(op) {
  if (operator && !justEvaluated) {
    evaluate();
  }
  previous = current;
  operator = op;
  justEvaluated = false;
  current = "0";
}

function evaluate() {
  if (operator === null || previous === null) return;
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let result;

  switch (operator) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      result = b === 0 ? "Error" : a / b;
      break;
    default:
      return;
  }

  // Round to avoid floating point artifacts (e.g. 2.5 + 1.5 -> 4)
  if (typeof result === "number") {
    result = Math.round(result * 1e10) / 1e10;
  }

  current = String(result);
  operator = null;
  previous = null;
  justEvaluated = true;
  updateDisplay();
}

function clearAll() {
  current = "0";
  previous = null;
  operator = null;
  justEvaluated = false;
  updateDisplay();
}

document.querySelectorAll("[id^='btn-']").forEach((btn) => {
  const id = btn.id;

  if (id.startsWith("btn-") && !isNaN(id.split("-")[1])) {
    btn.addEventListener("click", () => inputDigit(id.split("-")[1]));
  }
});

document.getElementById("btn-dot").addEventListener("click", inputDot);
document.getElementById("btn-add").addEventListener("click", () => chooseOperator("+"));
document.getElementById("btn-subtract").addEventListener("click", () => chooseOperator("-"));
document.getElementById("btn-multiply").addEventListener("click", () => chooseOperator("*"));
document.getElementById("btn-divide").addEventListener("click", () => chooseOperator("/"));
document.getElementById("btn-equals").addEventListener("click", evaluate);
document.getElementById("btn-clear").addEventListener("click", clearAll);
