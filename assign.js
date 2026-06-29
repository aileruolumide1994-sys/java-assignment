const student = {
    name: "olumide",
    score: 89
};
let result;
if (student.score >= 70){
    result = "Excellent";
}else if (student.score >= 50){
    result = "Pass";
} else {
    result = "Fail";
}
document.getElementById("demo").innerHTML = student.name + " " + result;


const profile = {
    firstName : "Aileru",
    lastName : "Olumide",
    age : 18,
    fullName: function() {
        return this.firstName + " " + this.lastName;
      }
    };
document.getElementById("demo1").innerHTML = profile.fullName();
document.getElementById("demo2").innerHTML = profile.age;

function checkNumber(num) {
    if (num % 2 == 0) {
    return "Even"}else{
        return "Odd"
    }
};
document.getElementById("demo3").innerHTML = checkNumber(2);

const greeting = () => "Hello name, welcome back!";
document.getElementById("demo4").innerHTML = greeting();


const product ={
    name : "Noodles",
    price : 12500,
    quantity : 5,
    totalCost: function() {
        return this.price * this.quantity;
    }
};
document.getElementById("demo5").innerHTML = product.name;
document.getElementById("demo6").innerHTML = product.totalCost();

function validatePassword(password) {

    if (password.length >= 8) {
        return "valid Password" }
    else{
            return "Password Too Short"
        }
};

document.getElementById("demo7").innerHTML = validatePassword("password");

let name = "oluwaseyi";
 result = name.toUpperCase();
 nameLength = name.length

 document.getElementById("demo8").innerHTML = result;
 document.getElementById("demo9").innerHTML = nameLength;

 let text = " "
const number = 5;
for (let i=1; i <= 12; i++){
    text +=`${number} x ${i} = ${number * i}<br>`;
    // console.log(number * i);
};
document.getElementById("demo10").innerHTML = text;




