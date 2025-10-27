
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');
let firstNum = '';
let operator = '';
let secondNum = '';
let shouldReset = false;

function resetCalculator() {
    firstNum = '';
    operator = '';
    secondNum = '';
    display.value = '';
    shouldReset = false;
}

function updateDisplay() {
    if (operator && firstNum !== '') {
        display.value = firstNum + ' ' + operator + ' ' + (secondNum ? secondNum : '');
    } else {
        display.value = firstNum || '';
    }
}

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const val = btn.textContent;
        if (val >= '0' && val <= '9' || val === '.') {
            if (!operator) {
                if (shouldReset) {
                    firstNum = '';
                    shouldReset = false;
                }
                if (val === '.' && firstNum.includes('.')) return;
                firstNum += val;
                updateDisplay();
            } else {
                if (shouldReset) {
                    secondNum = '';
                    shouldReset = false;
                }
                if (val === '.' && secondNum.includes('.')) return;
                secondNum += val;
                updateDisplay();
            }
        } else if (val === 'C') {
            resetCalculator();
            updateDisplay();
        } else if (val === '=') {
            if (operator && firstNum !== '' && secondNum !== '') {
                let result;
                switch (operator) {
                    case '+':
                        result = parseFloat(firstNum) + parseFloat(secondNum);
                        break;
                    case '-':
                        result = parseFloat(firstNum) - parseFloat(secondNum);
                        break;
                    case '*':
                        result = parseFloat(firstNum) * parseFloat(secondNum);
                        break;
                    case '/':
                        if (parseFloat(secondNum) === 0) {
                            result = 'Error';
                        } else {
                            result = parseFloat(firstNum) / parseFloat(secondNum);
                        }
                        break;
                }
                display.value = result;
                firstNum = result.toString();
                operator = '';
                secondNum = '';
                shouldReset = true;
            }
        } else {
            if (firstNum !== '' && !operator) {
                operator = val;
                updateDisplay();
            }
        }
    });
});