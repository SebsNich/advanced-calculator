// ===============================
// 1. SELECCIÓN DE ELEMENTOS
// ===============================
const display = document.getElementById('display');

const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const scientificButtons = document.querySelectorAll('[data-scientific]');
const clearButton = document.querySelector('[data-action="clear"]');
const decimalButton = document.querySelector('[data-action="decimal"]');
const equalsButton = document.querySelector('[data-action="equals"]');

// ===============================
// 2. ESTADO DE LA CALCULADORA
// ===============================
const calculatorState = {
    displayValue: '0',
    firstOperand: null,
    operator: null,
    waitingForSecondOperand: false
};

// ===============================
// 3. ACTUALIZAR DISPLAY
// ===============================
function updateDisplay() {
    display.textContent = calculatorState.displayValue;
}

// ===============================
// 4. INGRESAR NÚMEROS
// ===============================
function inputNumber(number) {
    if (calculatorState.waitingForSecondOperand) {
        calculatorState.displayValue = number;
        calculatorState.waitingForSecondOperand = false;
        return;
    }

    if (calculatorState.displayValue === '0') {
        calculatorState.displayValue = number;
    } else {
        calculatorState.displayValue += number;
    }
}

// ===============================
// 5. INGRESAR DECIMAL
// ===============================
function inputDecimal() {
    if (calculatorState.waitingForSecondOperand) {
        calculatorState.displayValue = '0.';
        calculatorState.waitingForSecondOperand = false;
        return;
    }

    if (!calculatorState.displayValue.includes('.')) {
        calculatorState.displayValue += '.';
    }
}

// ===============================
// 6. REINICIAR CALCULADORA
// ===============================
function resetCalculator() {
    calculatorState.displayValue = '0';
    calculatorState.firstOperand = null;
    calculatorState.operator = null;
    calculatorState.waitingForSecondOperand = false;
}

// ===============================
// 7. CÁLCULO BÁSICO
// ===============================
function calculate(first, second, operator) {
    switch (operator) {
        case '+':
        return first + second;
        case '-':
        return first - second;
        case '*':
        return first * second;
        case '/':
        if (second === 0) {
            return 'Error';
        }
        return first / second;
        default:
        return second;
    }
}

// ===============================
// 8. MANEJO DE OPERADORES
// ===============================
function handleOperator(nextOperator) {
    const inputValue = parseFloat(calculatorState.displayValue);

    if (calculatorState.operator && calculatorState.waitingForSecondOperand) {
        calculatorState.operator = nextOperator;
        return;
    }

    if (calculatorState.firstOperand === null) {
        calculatorState.firstOperand = inputValue;
    } else if (calculatorState.operator) {
        const result = calculate(
        calculatorState.firstOperand,
        inputValue,
        calculatorState.operator
        );

        calculatorState.displayValue = String(result);

        if (result === 'Error') {
        calculatorState.firstOperand = null;
        calculatorState.operator = null;
        calculatorState.waitingForSecondOperand = false;
        return;
        }

        calculatorState.firstOperand = result;
    }

    calculatorState.waitingForSecondOperand = true;
    calculatorState.operator = nextOperator;
}

// ===============================
// 9. GRADOS A RADIANES
// ===============================
function degreesToRadians(degrees) {
    return degrees * (Math.PI / 180);
}

// ===============================
// 10. FUNCIONES CIENTÍFICAS
// ===============================
function applyScientificFunction(funcName) {
    const currentValue = parseFloat(calculatorState.displayValue);

    if (funcName === 'π') {
        calculatorState.displayValue = String(Math.PI);
        return;
    }

    if (isNaN(currentValue)) {
        calculatorState.displayValue = 'Error';
        return;
    }

    let result;

    switch (funcName) {
        case 'sin':
        result = Math.sin(degreesToRadians(currentValue));
        break;

        case 'cos':
        result = Math.cos(degreesToRadians(currentValue));
        break;

        case 'tan':
        result = Math.tan(degreesToRadians(currentValue));
        break;

        case 'log':
        if (currentValue <= 0) {
            calculatorState.displayValue = 'Error';
            return;
        }
        result = Math.log10(currentValue);
        break;

        case 'ln':
        if (currentValue <= 0) {
            calculatorState.displayValue = 'Error';
            return;
        }
        result = Math.log(currentValue);
        break;

        case '√':
        if (currentValue < 0) {
            calculatorState.displayValue = 'Error';
            return;
        }
        result = Math.sqrt(currentValue);
        break;

        default:
        calculatorState.displayValue = 'Error';
        return;
    }

    calculatorState.displayValue = String(result);
    calculatorState.firstOperand = null;
    calculatorState.operator = null;
    calculatorState.waitingForSecondOperand = false;
}

// ===============================
// 11. BOTÓN IGUAL
// ===============================
function handleEquals() {
    if (
        calculatorState.operator === null ||
        calculatorState.waitingForSecondOperand
    ) {
        return;
    }

    const secondOperand = parseFloat(calculatorState.displayValue);

    const result = calculate(
        calculatorState.firstOperand,
        secondOperand,
        calculatorState.operator
    );

    calculatorState.displayValue = String(result);

    if (result === 'Error') {
        calculatorState.firstOperand = null;
    } else {
        calculatorState.firstOperand = result;
    }

    calculatorState.operator = null;
    calculatorState.waitingForSecondOperand = false;
}

// ===============================
// 12. EVENTOS
// ===============================
numberButtons.forEach((button) => {
    button.addEventListener('click', () => {
        inputNumber(button.dataset.number);
        updateDisplay();
    });
});

operatorButtons.forEach((button) => {
    button.addEventListener('click', () => {
        handleOperator(button.dataset.operator);
        updateDisplay();
    });
});

scientificButtons.forEach((button) => {
    button.addEventListener('click', () => {
        applyScientificFunction(button.dataset.scientific);
        updateDisplay();
    });
});

decimalButton.addEventListener('click', () => {
    inputDecimal();
    updateDisplay();
});

clearButton.addEventListener('click', () => {
    resetCalculator();
    updateDisplay();
});

equalsButton.addEventListener('click', () => {
    handleEquals();
    updateDisplay();
});

// ===============================
// 13. INICIALIZAR DISPLAY
// ===============================
updateDisplay();