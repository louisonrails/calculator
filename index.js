const numberKeys = document.querySelectorAll(".number");
const ac = document.getElementById("ac");
const displayResult = document.querySelector(".display-result");
let firstOperator = "";

numberKeys.forEach(number => {
    number.addEventListener("click", function(){
        firstOperator += `${number.id}`;
        displayResult.textContent = firstOperator;
    })
});

ac.addEventListener("click", function(){
    displayResult.textContent = "0";
    firstOperator = "";
});