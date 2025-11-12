const expressionElement = document.getElementById("expression");
const resultElement = document.getElementById("result");

let currentExpression = "";
let currentResult = "";

function updateDisplay() {
  expressionElement.textContent = currentExpression;
  resultElement.textContent = currentResult;
}

function handleButtonClick(event) {
  const value = event.target.dataset.value;
  const action = event.target.dataset.action;

  if (action === "clear") {
    currentExpression = "";
    currentResult = "";
  } else if (action === "negate") {
    if (currentExpression) {
      currentExpression = currentExpression.startsWith("-")
        ? currentExpression.slice(1)
        : "-" + currentExpression;
    }
  } else if (action === "backspace") {
    currentExpression = currentExpression.slice(0, -1);
  } else if (action === "submit") {
    try {
      let result = eval(currentExpression);

      if (Math.abs(result) > 1e15 || Math.abs(result) < 1e-15) {
        currentResult = result.toExponential(2);
      } else {
        currentResult = result.toFixed(2);
      }
    } catch (e) {
      currentResult = "Error";
    }
  } else if (action === "mod") {
    if (currentExpression) {
      const lastNumberMatch = currentExpression.match(/(\d+(\.\d+)?)$/);
      if (lastNumberMatch) {
        const lastNumber = lastNumberMatch[0];

        const newLastNumber = parseFloat(lastNumber) / 100;

        currentExpression = currentExpression.replace(
          lastNumber,
          newLastNumber
        );
      }
    }
  } else {
    if (action === "number" || action === "decimal") {
      if (currentExpression === "" || /[+\-*/]$/.test(currentExpression)) {
        currentExpression += value;
      } else {
        const lastNumber = currentExpression.split(/[\+\-\*/]/).pop();
        if (lastNumber.length < 16) {
          currentExpression += value;
        }
      }
    } else {
      if (/[+\-*/]$/.test(currentExpression) && /[+\-*/]/.test(value)) {
        return;
      }
      currentExpression += value;
    }
  }

  updateDisplay();
}

const buttons = document.querySelectorAll(".btn");
buttons.forEach((button) => {
  button.addEventListener("click", handleButtonClick);
});

updateDisplay();
