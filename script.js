function calculate(operation) {
    let num1 = parseFloat(document.getElementById('num1').value);
    let num2 = parseFloat(document.getElementById('num2').value);
    let result;

    if (operation === "+") result = n1 + n2;
    if (operation === "-") result = n1 - n2;
    if (operation === "*") result = n1 * n2;
    if (operation === "/") result = n1 / n2;

    document.getElementById('result').innerText = "Result: " + result;
}
function clearResult() {
    document.getElementById('num1').value = "";
    document.getElementById('num2').value = "";
    document.getElementById('result').innerText = "Result: ";
}