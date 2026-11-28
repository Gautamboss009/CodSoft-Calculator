const display = document.getElementById('display');
const historyBox = document.getElementById('history');
let isEvaluated = false;

function append(val) {
    const operators = ['+', '-', '*', '/', '%'];

  
    if (isEvaluated && !operators.includes(val)) {
        display.value = '';
        historyBox.textContent = '';
    }
    isEvaluated = false;

    const lastChar = display.value.slice(-1);

   
    if (operators.includes(val) && operators.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + val;
        return;
    }

    
    if (display.value === '' && ['*', '/', '%'].includes(val)) {
        return;
    }

    display.value += val;
}

function clearAll() {
    display.value = '';
    historyBox.textContent = '';
    isEvaluated = false;
}

function deleteOne() {
    if (isEvaluated) {
        clearAll();
        return;
    }
    display.value = display.value.slice(0, -1);
}

function solve() {
    if (display.value === '') return;

    try {
        
        let formattedHistory = display.value
            .replace(/\*/g, ' × ')
            .replace(/\//g, ' ÷ ')
            .replace(/\+/g, ' + ')
            .replace(/\-/g, ' − ');

        let result = Function('"use strict";return (' + display.value + ')')();

      
        if (!Number.isInteger(result)) {
            result = parseFloat(result.toFixed(6));
        }

        historyBox.textContent = formattedHistory + ' =';
        display.value = result;
        isEvaluated = true;
    } catch (err) {
        display.value = 'Error';
        isEvaluated = true;
    }
}


document.addEventListener('keydown', (e) => {
    if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '%', '.'].includes(e.key)) {
        append(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        solve();
    } else if (e.key === 'Backspace') {
        deleteOne();
    } else if (e.key === 'Escape') {
        clearAll();
    }
});
