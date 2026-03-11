const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.textContent;

        if (value === "C") {
            currentInput = "";
            display.value = "";
        }

        else if (value === "CE") {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
        }

        else if (value === "=") {
            try {
                currentInput = eval(currentInput).toString();
                display.value = currentInput;
            } catch {
                display.value = "Error";
            }
        }

        else {
            currentInput += value;
            display.value = currentInput;
        }

    });
});