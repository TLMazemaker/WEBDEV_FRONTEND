function calculate(symbol){
    let numbers = document.querySelectorAll('input');
    let firstNumber = numbers[0].value;
    let secondNumber = numbers[1].value;

    if (firstNumber < 0 || secondNumber < 0){
        alert("Number cannot be negative!");
        return;
    }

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

function calculateBMI(){
    let weight = document.querySelector("#weight").value;
    let height = document.querySelector("#height").value;

    height /= 100;

    let BMI = weight / (height * height);

    document.querySelector('#bmi').innerHTML = "BMI Score: " + BMI;
    let status;
    let color;

    if (BMI < 18.5) {
        status = "Underweight";
        color = "orange";
    } else if (BMI < 25){
        status = "Normal";
        color = "green";
    } else if (BMI < 30) {
        status = "Overweight";
        color = "blue";
    } else {
        status = "Obese";
        color = "red";
    }
    let statusText = document.querySelector("#status");
    statusText.innerHTML = "Status: " + status;
    statusText.style.color = color;
}

function login(){
    let inputs = document.querySelectorAll('input');
    let username = inputs[0].value;
    let password = inputs[1].value;

    if (username == "admin" && password == "123"){
        alert("Success! Welcome, Admin!");
    } else {
        alert("Incorrect Username or Password!");
    }
}

document.querySelector('form').addEventListener('submit', (event) => event.preventDefault());
