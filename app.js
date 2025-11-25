var displayValue = '0';
        var firstOperand = null;
        var waitingForSecondOperand = false;
        var operator = null;

        function updateUI() {
            var display = document.querySelector('.calculator-screen');
            display.value = displayValue;
        }

        updateUI();

        var keys = document.querySelector('.calculator-keys');
        keys.addEventListener('click', function(event) {
            var target = event.target;
            if (!target.matches('button')) {
                return;
            }

            if (target.classList.contains('operator')) {
                handleOperator(target.value);
                updateUI();
                return;
            }

            if (target.classList.contains('decimal')) {
                inputDecimal(target.value);
                updateUI();
                return;
            }

            if (target.classList.contains('all-clear')) {
                resetCalculator();
                updateUI();
                return;
            }

            inputDigit(target.value);
            updateUI();
        });

        function inputDigit(digit) {
            if (waitingForSecondOperand === true) {
                displayValue = digit;
                waitingForSecondOperand = false;
            } else {
                if (displayValue === '0') {
                    displayValue = digit;
                } else {
                    displayValue = displayValue + digit;
                }
            }
        }

        function inputDecimal(dot) {
            if (waitingForSecondOperand === true) return;

            if (displayValue.indexOf(dot) === -1) {
                displayValue += dot;
            }
        }

        function handleOperator(nextOperator) {
            var inputValue = parseFloat(displayValue);

            if (operator && waitingForSecondOperand) {
                operator = nextOperator;
                return;
            }

            if (firstOperand == null && !isNaN(inputValue)) {
                firstOperand = inputValue;
            } else if (operator) {
                var result = 0;
                if (operator === '/') {
                    result = firstOperand / inputValue;
                } else if (operator === '*') {
                    result = firstOperand * inputValue;
                } else if (operator === '+') {
                    result = firstOperand + inputValue;
                } else if (operator === '-') {
                    result = firstOperand - inputValue;
                }

                displayValue = String(result);
                firstOperand = result;
            }

            waitingForSecondOperand = true;
            operator = nextOperator;
        }

        function resetCalculator() {
            displayValue = '0';
            firstOperand = null;
            waitingForSecondOperand = false;
            operator = null;
        }