var fuel = +prompt("How much fuel you have?");

if(fuel <= 0.25){
    alert("Please stop and refill the fuel in your car!");
}else if(fuel >=0.26){
    alert("You have plenty of fuel left in your car, you can continue driving");
}