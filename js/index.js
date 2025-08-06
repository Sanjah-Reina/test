// const age = 50;
// let name = "Reina"
// var number = 100

// console.log(age);
// console.log(name);

// // assigning unction

// // method 1( fct  fct-name then action)
// function Greet() {
//     console.log("hello")
// }

// Greet();

// //  method 2( const fnt-name  fct  then action)
// const Hi =function () {
//     console.log("hello guys")
// }


// // method 3  best method(  )
// const functionName = () => {
//     console.log("hiiii")
// }


// // camel case
// function thisIsReina(){

// }

// // SNAKE CASE
// function this_is_reina() {

// }

// function hello() {

// }


// function Greetings(name) {
//     console.log( "i am " + name)
// }

// Greetings("Reina");



// function Sum( a,b,sum){
//     sum = a+b
//     console.log("sum is " + (a+b))
// }

// Sum(3,2);


// function Summation(c,d){
//     return c+d;
    
// }
// // let sum =  Summation(1,2);
// // console.log(sum)

//  function addTwoNumbers() {
//      const firstNumber = prompt("enter first num")
//     const secondtNumber =  prompt("enter first num")

//     let sum = firstNumber + secondtNumber;
//     console.log( "Sum of numbers is " + sum)
//  }
 
//  addTwoNumbers()







// assignment

// Step 1: Get user input
// let userName = prompt("What is your name?");
// let yearOfBirth = prompt("What year were you born?");
// let userColor = prompt("What is your favorite color?");

// // Step 2: Calculate age
// let currentYear = 2025;
// let userAge = currentYear - parseInt(yearOfBirth);

// // Step 3: Create a function
// function createMessage(userName, userAge, userColor) {
//   return `Hello ${userName}! You are ${userAge} years old and your favorite color is ${userColor}.`;
// }

// // Step 4: Consol-log final message
// let Message = createMessage(userName, userAge, userColor);
// console.log(Message);


// conditional  statements || data types

// const score = 20;

// if (score >= 80){
//   console.log("You have an A grade");
// }
// else if(score >=70 &&score <80){
//   console.log("You have a B grade");
// }
// else if(score >=50 && score < 70){
//   console.log("You have a C grade");
// }
// else {
//   console.log("Failed")
// }


// // switch
// switch(exxpresion){
//   case value1:
//     // code
//     break;
//   case value2:
//     //code
//     breaak

//   default:
// }

const score = 65;

switch(true){
  case score >=80:
    console.log("You have an A grade")
    break;
  case score >=70:
    console.log("You have an B grade")
    break;
  case score >=50 :
    console.log("You have a C grade")
    break;
  default:
    console.log("Failed")
}

const day = "Tuesday"

switch ( day ){
  case "Monday":
    console.log("Begining of the week")
    break;
  case "Friday":
    console.log("weekend is around the conner")
    break;
  case "Saturday":
    console.log("It is weekend ")
    break;
  case "Sunday":
    console.log("It is weekend ")
    break;
  default:
    console.log("You still got work to do")
}

