const display = document.getElementById('display');

function appendValue(value) {
    if (display.value === 'Error') clearDisplay();
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        const result = eval(display.value);
        if (result === Infinity || isNaN(result)) {
            display.value = 'Error';
        } else {
            display.value = Number(result.toFixed(4));
        }
    } catch (e) {
        display.value = 'Error';
    }
}