// Random Number Generator

var n = Math.random();
n = n * 6;
n = Math.round(n) + 1;
console.log(n);

//Love Calculator

prompt("Write down your name: ");
prompt("Write down your crush name: ");
var loveScore = Math.random();
loveScore = Math.floor(loveScore);
alert("Your love score is, " + loveScore);

function lifeInWeeks(age){
    var yearsRemaning = 90 - age;
    var days = yearsRemaning * 365;
    var weeks = yearsRemaning * 52;
    var months = yearsRemaning * 12;
    console.log("You have " + days + "days, "+ weeks +" weeks," + " and " + months + " months left!" );
    
    
}
lifeInWeeks(12);
