function calculate(symbol){
    let numbers = document.querySelectorAll('input');
    let firstNumber = numbers[0].value;
    let secondNumber = numbers[1].value;

    let result;

    if (symbol == "+"){
        result = firstNumber + secondNumber;
    } else if (symbol == "-"){
        result = firstNumber - secondNumber;
    } else if (symbol == "x"){
        result = firstNumber * secondNumber;
    } else {
        if (secondNumber == 0){
            result = "ERROR!";
        } else {
            result = firstNumber / secondNumber;
        }
    }

    document.querySelector('#result').innerHTML = "Result: "+result;
}

document.querySelector('form').addEventListener('submit', (event) => event.preventDefault());
