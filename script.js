const display = document.getElementById('display');
const historyBox = document.getElementById('history');
let isEvaluated = false;

function append(val) {
    const operators = ['+', '-', '*', '/', '%'];

    // अगर उत्तर आने के तुरंत बाद नया नंबर दबाया जाए तो स्क्रीन साफ हो जाए
    if (isEvaluated && !operators.includes(val)) {
        display.value = '';
        historyBox.textContent = '';
    }
    isEvaluated = false;

    const lastChar = display.value.slice(-1);

    // एक साथ दो ऑपरेटर (++ या */) लगने से रोकना
    if (operators.includes(val) && operators.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + val;
        return;
    }

    // शुरुआत में गलत ऑपरेटर दबाने से रोकना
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
        // इतिहास में सुंदर सिंबल्स दिखाना
        let formattedHistory = display.value
            .replace(/\*/g, ' × ')
            .replace(/\//g, ' ÷ ')
            .replace(/\+/g, ' + ')
            .replace(/\-/g, ' − ');

        let result = Function('"use strict";return (' + display.value + ')')();

        // लंबे दशमलव (decimals) को साफ करना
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

// कीबोर्ड से सीधे टाइप करने का स्मूथ सपोर्ट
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
