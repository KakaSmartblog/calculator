const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.innerText;

        switch(value) {
            case 'C':
                display.innerText = '';
                break;
            case '=':
                try {
                    display.innerText = eval(display.innerText);
                } catch {
                    display.innerText = 'Error';
                }
                break;
            case '←': // backspace
                display.innerText = display.innerText.slice(0, -1);
                break;
            default:
                display.innerText += value;
        }
    });
});
