document.addEventListener('DOMContentLoaded', function() {
    const display = document.querySelector('.current-operand');
    const previousDisplay = document.querySelector('.previous-operand');
    const numberButtons = document.querySelectorAll('.btn-number');
    const operatorButtons = document.querySelectorAll('.btn-operator');
    const equalsButton = document.querySelector('.btn-equals');
    const clearButton = document.querySelector('.btn-clear');
    const backspaceButton = document.querySelector('.btn-backspace');
    const decimalButton = document.querySelector('.btn-decimal');
    
    let currentOperand = '0';
    let previousOperand = '';
    let operation = null;
    let resetDisplay = false;
    
    // Update display
    function updateDisplay() {
        display.textContent = formatDisplayNumber(currentOperand);
        if (operation) {
            previousDisplay.textContent = `${formatDisplayNumber(previousOperand)} ${getOperationSymbol(operation)}`;
        } else {
            previousDisplay.textContent = previousOperand;
        }
    }
    
    // Format number for display (add commas for thousands)
    function formatDisplayNumber(number) {
        const stringNumber = number.toString();
        if (stringNumber.includes('.')) {
            const integerDigits = parseFloat(stringNumber.split('.')[0]);
            const decimalDigits = stringNumber.split('.')[1];
            let formattedInteger;
            
            if (isNaN(integerDigits)) {
                formattedInteger = '';
            } else {
                formattedInteger = integerDigits.toLocaleString('en', {
                    maximumFractionDigits: 0
                });
            }
            return `${formattedInteger}.${decimalDigits}`;
        } else {
            if (stringNumber === '') return '';
            return parseFloat(stringNumber).toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }
    }
    
    // Append number
    function appendNumber(number) {
        if (currentOperand === '0' || resetDisplay) {
            currentOperand = number;
            resetDisplay = false;
        } else {
            currentOperand += number;
        }
    }
    
    // Add decimal point
    function addDecimal() {
        if (resetDisplay) {
            currentOperand = '0.';
            resetDisplay = false;
            return;
        }
        
        if (currentOperand.includes('.')) return;
        
        currentOperand += '.';
    }
    
    // Choose operation
    function chooseOperation(op) {
        if (currentOperand === '') return;
        
        if (previousOperand !== '') {
            calculate();
        }
        
        operation = op;
        previousOperand = currentOperand;
        resetDisplay = true;
    }
    
    // Calculate
    function calculate() {
        let computation;
        const prev = parseFloat(previousOperand);
        const current = parseFloat(currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (operation) {
            case 'add':
                computation = prev + current;
                break;
            case 'subtract':
                computation = prev - current;
                break;
            case 'multiply':
                computation = prev * current;
                break;
            case 'divide':
                if (current === 0) {
                    alert("Cannot divide by zero!");
                    clear();
                    return;
                }
                computation = prev / current;
                break;
            case 'percentage':
                computation = prev % current;
                break;
            default:
                return;
        }
        
        // Handle floating point precision issues
        computation = Math.round(computation * 100000000) / 100000000;
        
        currentOperand = computation.toString();
        operation = null;
        previousOperand = '';
        resetDisplay = true;
    }
    
    // Get operation symbol for display
    function getOperationSymbol(op) {
        switch (op) {
            case 'add': return '+';
            case 'subtract': return '-';
            case 'multiply': return '×';
            case 'divide': return '÷';
            case 'percentage': return '%';
            default: return '';
        }
    }
    
    // Clear display
    function clear() {
        currentOperand = '0';
        previousOperand = '';
        operation = null;
    }
    
    // Delete last character
    function backspace() {
        if (currentOperand.length === 1) {
            currentOperand = '0';
        } else {
            currentOperand = currentOperand.slice(0, -1);
        }
    }
    
    // Event listeners for number buttons
    numberButtons.forEach(button => {
        button.addEventListener('click', () => {
            appendNumber(button.getAttribute('data-number'));
            updateDisplay();
        });
    });
    
    // Event listeners for operator buttons
    operatorButtons.forEach(button => {
        button.addEventListener('click', () => {
            chooseOperation(button.getAttribute('data-operation'));
            updateDisplay();
        });
    });
    
    // Event listener for equals button
    equalsButton.addEventListener('click', () => {
        calculate();
        updateDisplay();
    });
    
    // Event listener for clear button
    clearButton.addEventListener('click', () => {
        clear();
        updateDisplay();
    });
    
    // Event listener for backspace button
    backspaceButton.addEventListener('click', () => {
        backspace();
        updateDisplay();
    });
    
    // Event listener for decimal button
    decimalButton.addEventListener('click', () => {
        addDecimal();
        updateDisplay();
    });
    
    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') {
            appendNumber(e.key);
            updateDisplay();
        } else if (e.key === '.') {
            addDecimal();
            updateDisplay();
        } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
            let op;
            if (e.key === '+') op = 'add';
            if (e.key === '-') op = 'subtract';
            if (e.key === '*') op = 'multiply';
            if (e.key === '/') op = 'divide';
            chooseOperation(op);
            updateDisplay();
        } else if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            calculate();
            updateDisplay();
        } else if (e.key === 'Escape') {
            clear();
            updateDisplay();
        } else if (e.key === 'Backspace') {
            backspace();
            updateDisplay();
        } else if (e.key === '%') {
            chooseOperation('percentage');
            updateDisplay();
        }
    });
    
    // Initialize display
    updateDisplay();
});