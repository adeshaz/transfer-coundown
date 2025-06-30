import {student,Multiply} from './export.js';   
console.log(student('Tolu',12,"SQI")) // Outputs: my name is Tolu, I am 12 years old and I study at SQI

let cal = new Multiply(20,10);
console.log(cal.multiply()); // Outputs: 200
// This code imports the `student` function and `Multiply` class from the `export.js` module. It then uses the `student` 
// function to log a student's details and creates an instance of the `Multiply` class to multiply two numbers, logging the result to the console.