const display = document.getElementById("display");
const button = document.querySelectorAll(".btn");

let firstNumber = null;
let operator = null;
let shouldResetDisplay = false;

button.forEach(function (btn) {
  btn.addEventListener("click", function () {

    const value = btn.dataset.value;

    if(value === "+" || value === "-" || value === "*" || value === "/"){
     firstNumber = Number(display.textContent);
     operator = value;
     shouldResetDisplay = true;
    }

    if(value === "="){
        const secondNumber = Number(display.textContent);

        if(operator === "+"){
            const result = firstNumber + secondNumber 
            display.textContent = result;
        }

         if(operator === "-"){
            const result = firstNumber - secondNumber 
            display.textContent = result;
        }

         if(operator === "*"){
            const result = firstNumber * secondNumber 
            display.textContent = result;
        }

         if(operator === "/"){
            const result = firstNumber / secondNumber 
            display.textContent = result;
        }
    }

    if (value === "AC") {
      display.textContent = 0;
      firstNumber = null;
      operator = null;
      shouldResetDisplay = false;
    }

    if(value === "DEL"){
        if(display.textContent.length > 1){
            display.textContent = display.textContent.slice(0, -1)
        }
        else {
            display.textContent = 0;
        }
    }

    if (!isNaN(value)) {
        if(shouldResetDisplay){
            display.textContent = value;
            shouldResetDisplay = false;
        }

    else if (display.textContent === "0") {
        display.textContent = value;
      }
       else {
        display.textContent = display.textContent + value;
      }
    }
  });
});
