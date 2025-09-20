var num1 = +prompt("Enter the number");
var num2 = +prompt("Enter the number");
var operator = prompt("Enter the operator");

if(operator === "+"){
    alert(num1 + num2);
}else if(operator === "-"){
    alert(num1 - num2);
}else if(operator === "*"){
    alert(num1 * num2);
}else if(operator === "/"){
    alert(num1 / num2);
}