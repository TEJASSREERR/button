function calculate(operator) {

    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);
    let n3 = document.getElementById("num3").value;

    let numbers = [n1, n2];

    if (n3 !== "") {
        numbers.push(Number(n3));
    }

    let result;

    switch(operator) {

        case '+':
            result = numbers.reduce((a,b) => a+b);
            break;

        case '-':
            result = numbers.reduce((a,b) => a-b);
            break;

        case '*':
            result = numbers.reduce((a,b) => a*b);
            break;

        case '/':
            result = numbers.reduce((a,b) => a/b);
            break;

        case '%':
            result = n1 % n2;
            break;

        case 'max':
            result = Math.max(...numbers);
            break;

        case 'min':
            result = Math.min(...numbers);
            break;

        case 'avg':
            result = numbers.reduce((a,b)=>a+b) / numbers.length;
            break;
    }

    document.getElementById("output").textContent =
        "Result = " + result;
}