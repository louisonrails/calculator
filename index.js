const numberKeys = document.querySelectorAll(".number");
const operationKeys = document.querySelectorAll(".operator");
const acButton = document.getElementById("ac");
const decimalButton = document.querySelector(".dot");
const equalButton = document.getElementById("equal");
const displayResult = document.querySelector(".display-result");

let firstNumber = "";
let secondNumber = "";
let currentOperation = null;
let shouldResetDisplay = false;

function updateDisplay(value) {
    displayResult.textContent = value || "0";
}

// Number button click handlers
numberKeys.forEach(number => {
    number.addEventListener("click", () => {
        if (shouldResetDisplay) {
            firstNumber = "";
            shouldResetDisplay = false;
        }
        if (currentOperation === null) {
            firstNumber += number.textContent;
            updateDisplay(firstNumber);
        } else {
            secondNumber += number.textContent;
            updateDisplay(secondNumber);
        }
    });
});

// Decimal button handler
decimalButton.addEventListener("click", () => {
    if (shouldResetDisplay) {
        firstNumber = "";
        shouldResetDisplay = false;
    }
    if (currentOperation === null) {
        if (!firstNumber.includes(".")) {
            firstNumber = firstNumber || "0";
            firstNumber += ".";
            updateDisplay(firstNumber);
        }
    } else {
        if (!secondNumber.includes(".")) {
            secondNumber = secondNumber || "0";
            secondNumber += ".";
            updateDisplay(secondNumber);
        }
    }
});

// Operator button handlers
operationKeys.forEach(operator => {
    operator.addEventListener("click", () => {
        if (operator.id === "equal") {
            if (firstNumber && secondNumber && currentOperation) {
                const result = operate(parseFloat(firstNumber), parseFloat(secondNumber), currentOperation);
                updateDisplay(result);
                firstNumber = result.toString();
                secondNumber = "";
                currentOperation = null;
                shouldResetDisplay = true;
            }
        } else if (operator.id === "percentage") {
            if (firstNumber && !secondNumber && !currentOperation) {
                const result = parseFloat(firstNumber) / 100;
                updateDisplay(result);
                firstNumber = result.toString();
                shouldResetDisplay = true;
            }
        } else {
            if (firstNumber && !secondNumber) {
                currentOperation = operator.id;
                shouldResetDisplay = false;
            } else if (firstNumber && secondNumber && currentOperation) {
                const result = operate(parseFloat(firstNumber), parseFloat(secondNumber), currentOperation);
                updateDisplay(result);
                firstNumber = result.toString();
                secondNumber = "";
                currentOperation = operator.id;
                shouldResetDisplay = false;
            }
        }
    });
});

// AC button handler
acButton.addEventListener("click", () => {
    firstNumber = "";
    secondNumber = "";
    currentOperation = null;
    shouldResetDisplay = false;
    updateDisplay("0");
});

// Arithmetic operations
function operate(num1, num2, operation) {
    switch (operation) {
        case "add":
            return num1 + num2;
        case "subtract":
            return num1 - num2;
        case "multiply":
            return num1 * num2;
        case "divide":
            return num2 !== 0 ? num1 / num2 : "Error";
        default:
            return num1;
    }
}