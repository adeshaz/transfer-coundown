// output commands
// alert('Hello world');
// prompt('How are you doing?');
// prompt('What is your name?');
// confirm('Are you sure you wanna delete this?');
// var fullname = 'abdulhafiz'
// console.log(fullname);
// console.log('Hello world');
// console.log('How are you doing?');
// console.log( typeof "I am fine");
// console.log(20 +20);
// console.log('20'+ 20);
// console.log( typeof "20");
// console.log(true);
// console.log(false);

// var number = 20
// console.log(number);
// var task = true
// console.log(task);

// let age = prompt ('what is your age?')
// console.log(age);

// var fullname = prompt('Enter your full name')
// console.log(fullname);

// let deleted = confirm('Are you sure you want to delete this?')
// console.log(deleted);


//  age =18
// console.log(age);
// const school = 'uniosun'
// console.log(school);

// var fullname = 'abdul'
// console.log(fullname);
// fullname ='akin'
// console.log(fullname);

// let surname = 'adeayo'
// console.log( surname);
//  surname = 'ade'
// console.log( surname);
// surname = 'kunle'
// console.log( surname);

// class 13-05-2025
// let username = prompt('Enter your username')
// console.log(username);
// document.getElementById('name').innerHTML = username

// let school = prompt('Enter your school name')
// console.log(school);
// document.getElementById('school').innerHTML = school

// document.getElementById('message').innerHTML = 'Hello world'

// classwork 13-05-2025
// 1. Create a variable and assign it a value of your choice.

// let age = prompt('Enter your age')
// console.log(age);
// document.getElementById('age').innerHTML = age

// let country = prompt('Enter your country')
// console.log(country);
// document.getElementById('country').innerText = country 

// let hobby = prompt('Enter your hobby')
// console.log(hobby);
// document.getElementById('hobby').innerText = hobby
// let food = confirm('would you like to eat?')
// console.log(food);
// document.getElementById('food').innerText = food


// // concatenation
// console.log(' My name is ' + username +'.' + ' I attend ' + school);
// console.log(' My name is ' , username ,'.' , ' I attend ' + school);
// // template literals `${}`
// console.log(`My name is ${username}. I attend ${school}`);
// document.getElementById('message').innerText = `My name is ${username}. I attend ${school}`
// document.getElementById('message').innerText += `My name is ${username}. I attend ${school} <br>` 

// ASSIGNMENT 13-05-2025
// let x = prompt('Enter a number')
// let y = prompt('Enter a number')
// // let z= x + y
// console.log(Number (x)+ Number (y));
// console.log(Number (x)+ Number (y));
// // document.getElementById('answer').innerText = x + y
// console.log(`The sum of ${x} and ${y} is ${Number (x)+ Number (y)}`);
// document.getElementById('answer').innerText = `The sum of ${x} and ${y} is ${(Number (x)+ Number (y))}`

// console.log(Number (x)- Number (y));
// document.getElementById('answer').innerText = x - y
// console.log(`The sum of ${x} and ${y} is ${Number (x) - Number (y)}`);
// document.getElementById('answer').innerText = `The difference of ${x} and ${y} is ${(Number (x) - Number (y))}`

//  console.log(Number (x) * Number (y));
// document.getElementById('answer').innerText = x * y 
// console.log(`The product of ${x} and ${y} is ${Number (x) * Number (y)}`);
//  document.getElementById('answer').innerText = `The product of ${x} and ${y} is ${(Number (x) * Number (y))}`

//  console.log(x / y);
// document.getElementById('answer').innerText = x / y 
// console.log(`The division of ${x} and ${y} is ${x / y}`);
//  document.getElementById('answer').innerText = `The division of ${x} and ${y} is ${x / y}`

//  console.log(x % y);
// document.getElementById('answer').innerText = x % y
// console.log(`The modulus of ${x} and ${y} is ${x % y}`);
//  document.getElementById('answer').innerText = `The modulus of ${x} and ${y} is ${x % y}`

//  console.log(x ** y);
// document.getElementById('answer').innerText = x ** y
// console.log(`The exponent of ${x} and ${y} is ${x ** y}`);
//  document.getElementById('answer').innerText = `The exponent of ${x} and ${y} is ${x ** y}`



// class 14-05-2025
// let a = "5.4"
// let b = "4"
// console.log(a);

// console.log(a + b);
// console.log(Number (a)+ Number (b));
// console.log(parseInt(a) + parseInt(b));
// console.log(parseFloat(a));

// let c ="42.5abc"
// let d = 5
// console.log(Number(c));
// console.log(parseInt(c) + d);
// console.log(parseFloat(c) + d);

// let answer = parseInt(c) + d
// document.getElementById('message').innerHTML =`The answer is ${answer}`

// Assignment operator
//  let a =12
//  let b = a**=3
// console.log(b);

// comparism operator..before you understand it..learn statement we have three types of statement
// Note using == doesnt check about the data type whether number or string
// note using === check both the data type and string
// if statement
// if (condition){
//      code to execute
// }
// let a = 5
// if (a==8){
//     console.log('The statement is true');
// }
// else{
//     console.log("The statement is not true");
    
// }

// let b = 5
// if (b ==="5"){
//     console.log('The statement is true');
// }
// else if( b === 5){
//     console.log('the statement is also true');
    
// }
// else{
//     console.log("The statement is not true");
    
// }
// let c = 5
// if (c ==="5"){
//     console.log('The statement is true');
// }
// else if( c ==="6"){
//     console.log('the statement is also true');
    
// }
// else{
//     console.log("The statement is not true");
    
// }


// if (c !="5"){
//     console.log('The statement is true');
// }
// else if( c !== 5){
//     console.log('the statement is also true');
    
// }
// else{
//     console.log("The statement is not true");
    
// }


// assigment 14-05-2025
// let e = 10
//  e = prompt("Enter digits")

//  console.log(Number (e));

// document.getElementById('answer').innerText = e
// console.log(`The answer is ${Number (e)}`);
// document.getElementById('answer').innerText = `The answer is ${(Number (e))}`

// let e = 10
// if(e == '10'){
//     console.log('the answer is right');   
// }
// else if( e==='10'){
//     console.log('the answer is not right');
// }
// else if( e !=='10'){
//     console.log('the answer is partially right');
// }
// else if( e!='10'){
//     console.log('the answer is partially not right');
// }
// else{
//     console.log('the answer is wrong');
    
// }
// class 15-05-2025
// let b =30
// console.log(b>=30);

// let age = 19
// if(age == 18){
//     console.log("you are 18");
// }
//     else if(age < 18){
//         console.log("you are not yet an adult");
        
//     }
//     else if(age >70){
//         console.log('you are an oldie');
        
//     }
// else if(age !=="19"){
//     console.log('you are 19');
    
// }
// else if(age === "16"){
//     console.log('you are 16')
// }
// else{ 
//     console.log("you are not 18");
    
// }

// let c =54
// if(c== "35"){
//     console.log("c is 35");
// }
// else if (c > 2){
//     console.log("c is greater than 2");
// }
// else if (c ==="54"){
//     console.log("c is 54"); 
// }
// else{
//     console.log("c is not 35");  
// }

// logical operators
// logical AND (&&)
// t && t = t
// t && f = f
// f && t = f
// f && f = f

// let d =15
// if(d > 10 && d < 20){
//     console.log("d is between 10 and 20"); 
// }
// if(d > 10 && d == 20){
//     console.log("This statement is not true"); 
// }
// if(d < 10 && d ==15){
//     console.log("This statement is also not true"); 
// }
// if(d < 10 && d > 25){
//     console.log("This statement is definitely not true"); 
// }
// if(d > 14 && d ==15){
//     console.log("This statement is true"); 
// }

// logical OR (||)
// t || t = t
// t || f = t
// f || t = t
// f || f = f

// let dd =15
// if(dd > 10 || dd < 20){
//     console.log("dd is between 10 and 20"); 
// }
// if(dd > 10 || dd == 20){
//     console.log("This statement is also true"); 
// }
// if(dd < 10 || dd ==15){
//     console.log("This statement is  definitely true"); 
// }
// if(dd < 10 || dd > 25){
//     console.log("This statement is not true"); 
// }
// if(dd > 14 || dd ==15){
//     console.log("This statement is true"); 
// }

// let age =27
// if (age >=13 && age < 20){
//     console.log("you are a teenager");
// }
// else if (age > 21 && age <= 40){
//     console.log("You are an adult");   
// }
// else if (age >=1 && age <= 3){
//     console.log("You are a toddler");   
// }
// else{
//     console.log("You are not a teenager, adult, or toddler");
// }


//   logical not(!)
 let isLoggedIn = true
 if( isLoggedIn){
     console.log("you are logged in"); 
}
else{
     console.log("you are not logged in"); 
 }

 let isCompleted = true
 if(!isCompleted){
     console.log('Your task is not completed'); 
 }
 else{
    console.log('Your task is completed');
 }
//  class 19-05-2025

 let isAdmin = true
 if(!isAdmin){
     console.log('You have access to the staff portal'); 
 }
 else{
    console.log('You do not  have access to the staff portal');
 }



// ASSIGNMENT 15-05-2025
//  let x = prompt('grade')
//  x= 100;
//  console.log(x);
    // let y = prompt('test score')
    // y = a - f
    // console.log(y); 
    // let z = prompt ('result')
    // z= x - y
    //  console.log(Number (x) - Number (y));
    // console.log(z);

//  let e = prompt('test low passing score')
//     e= 40-44.99
//     console.log(e);
//     let d = prompt('test less than satisfactory passing score')
//     d= 45-49.99
//     console.log(d);
//     let c = prompt('test satisfactory passing score')
//     c= 50-59.99
//     console.log(c);
//     let b = prompt('test good score')
//     b= 60-69.99
//     console.log(b);
//     let a = prompt('test excellent score')
//     a= 70-100
//     console.log(a);


//     let grade = prompt('student score')

//    console.log(Number(grade) );
//    if (grade >= 70 && grade <= 100){
//       console.log("Your grade is A");
//        document.getElementById('answer').innerText = `The Result of a student with  excellent score is ${Number (grade) }`
//    }
//    else if (grade >= 60 && grade <= 69.9){
//            console.log("Your grade is B");
//              document.getElementById('answer').innerText = `The Result of a student with good score  is ${Number (grade) }`

//    }
//    else if (grade >= 50 && grade <= 59.9){
//     console.log("Your grade is C");
//       document.getElementById('answer').innerText = `The Result of a student with satisfactory passing score  is ${Number (grade) }`
// }
// else if (grade >= 45 && grade <= 49.9){
//     console.log("Your grade is D");
//      document.getElementById('answer').innerText = `The Result of a student with less than satisfactory passing score  is ${Number (grade) }`
// }
// else if (grade >= 40 && grade <= 44.9){
//     console.log("Your grade is E");
//     document.getElementById('answer').innerText = `The Result of a student with low passing score  is ${Number (grade) }`
// }

//     else{
//        console.log('Your grade is f');
//          document.getElementById('answer').innerText = `The Result of a student that failed is ${Number (grade) }`
//     }

// //    document.getElementById('answer').innerText = grade
//     console.log(`The Result of a student is  ${Number (grade)}`);


//  class 19-05-2025 topic : function
//  function is a block of code that performs a specific task. It is reusable and can be called multiple times in a program. 
// Functions can take parameters and return values.
//  Functions are defined using the function keyword, followed by the function name, parentheses, and curly braces.
//  The parentheses can contain parameters, which are variables that can be passed to the function when it is called.
//  The curly braces contain the code that will be executed when the function is called.
//  Functions can also return values using the return keyword. The return value can be used in other parts of the program.
//  Functions can be called by using the function name followed by parentheses. 
// If the function takes parameters, the values can be passed inside the parentheses.
//  Functions can also be assigned to variables, which allows them to be passed as arguments to other functions or returned from other functions.
//  Functions can be anonymous, meaning they do not have a name, and can be defined using arrow function syntax.
//  Functions can also be defined as methods of objects, which allows them to be called on the object itself.
//  Functions can be used to create closures, which are functions that have access to variables in their outer scope even after the outer function has returned.
//  Functions can also be used to create higher-order functions, which are functions that take other functions as arguments or return functions as their result.
//  Functions can be used to create callbacks, which are functions that are passed as arguments to other functions and are executed at a later time.
//  Functions can also be used to create promises, which are objects that represent the eventual completion or failure of an asynchronous operation and its resulting value.
//  Functions can also be used to create async/await, which is a syntax for working with promises that allows for more readable and maintainable code.
//  Functions can also be used to create generators, which are functions that can be paused and resumed, allowing for more efficient and flexible code execution.
//  Functions can also be used to create iterators, which are objects that allow for iteration over a collection of values.
//  Functions can also be used to create modules, which are self-contained units of code that can be imported and exported between different parts of a program.
//  Functions can also be used to create classes, which are blueprints for creating objects with specific properties and methods.
//  Functions can also be used to create inheritance, which allows for the creation of new classes that inherit properties and methods from existing classes.
//  Functions can also be used to create polymorphism, which allows for the creation of objects that can take on multiple forms or types.
//  Functions can also be used to create encapsulation, which allows for the creation of objects that hide their internal state and behavior from the outside world.
//  Functions can also be used to create abstraction, which allows for the creation of objects that expose only the necessary functionality while hiding the implementation details.
//  Functions can also be used to create interfaces, which are contracts that define the expected behavior of an object without specifying how it should be implemented.
//  Functions can also be used to create design patterns, which are reusable solutions to common problems in software design.
//  Functions can also be used to create frameworks, which are reusable libraries of code that provide a structure for building applications.
//  Functions can also be used to create libraries, which are collections of reusable code that can be used in multiple projects.
//  Functions can also be used to create APIs, which are interfaces that allow different software components to communicate with each other.
//  Functions can also be used to create SDKs, which are software development kits that provide tools and libraries for building applications on a specific platform.
//  Functions can also be used to create plugins, which are add-ons that extend the functionality of existing software applications.
//  Functions can also be used to create extensions, which are additional features that can be added to existing software applications.
//  Functions can also be used to create themes, which are visual styles that can be applied to existing software applications.
//  Functions can also be used to create templates, which are pre-defined structures that can be used to create new documents or files.
//  Functions can also be used to create components, which are reusable building blocks that can be used to create user interfaces.
//  Functions can also be used to create modules, which are self-contained units of code that can be imported and exported between different parts of a program.
//  Functions can also be used to create packages, which are collections of related modules that can be distributed and installed together.
//  Functions can also be used to create applications, which are complete software programs that can be run on a computer or device.
//  Functions can also be used to create services, which are software components that provide specific functionality to other software components or applications.
//  Functions can also be used to create microservices, which are small, independent services that can be deployed and scaled independently of each other.
//  Functions can also be used to create serverless applications, which are applications that run in the cloud without the need for a dedicated server.





 function greetings() {
    console.log('Good morning everyone');
    document.getElementById('myscreen').innerText = 'Good morning everyone'
 }
greetings()

// function introduce() {
//     let myName = prompt('Enter your name')
//     console.log(`My name is ${myName}`);
//     document.getElementById('myscreen').innerHTML += `My name is ${myName}`
// }
// introduce()

// function school(){
//     console.log('The name of my school is uniosun');
//     document.getElementById('myscreen').innerHTML += 'The name of my school is uniosun'
// }
// school()

// function course(){
//     console.log('I am studying computer science');
//     document.getElementById('myscreen').innerHTML += 'I am studying computer science'
// }


// function submit(){
//     let fullname = document.getElementById('fullname').value;
//     let email = document.getElementById('email').value
//     let password = document.getElementById('password').value

//     if (fullname == "" || email == "" || password == "") {
//         alert('Please enter your full name')
//     }
//     else{
//         console.log(fullname, email, password);
//         document.getElementById("fullname").value = ''
//         document.getElementById("email").value = ''
//         document.getElementById("password").value = ''
//     }
// }




function Submit(){
    let fullname = document.getElementById('fullname').value;
    let email = document.getElementById('email').value
    let password = document.getElementById('password').value
    let warning = document.getElementById('warning')
    let warningone = document.getElementById('warningone')
    let warningtwo = document.getElementById('warningtwo')

    if (fullname == "" ) {
        warning.style.display = 'block'
        warning.style.color = 'red'
        warning .style.fontSize = '15px'
    }
        if (email == "") {
        warningone.style.display = 'block'
        warningone.style.color = 'red'
        warningone .style.fontSize = '15px'
        }
        if (password == "") {
        warningtwo.style.display = 'block'
        warningtwo.style.color = 'red'
        warningtwo .style.fontSize = '15px'

    }
    else{
        warning.style.display = 'none'
        warningone.style.display = 'none'
        warningtwo.style.display = 'none'
        console.log(fullname, email, password);
        document.getElementById('myScreen').innerHTML += 'MY fullname is ' + fullname + '<br>'
      document.getElementById('myScreen').innerHTML += 'MY email is ' + email + '<br>'
        document.getElementById('myScreen').innerHTML += 'MY password is ' + password + '<br>'
        myScreen.style.color = 'blue'
        myScreen.style.fontSize = '20px'
        myScreen.style.fontWeight = 'bold'
        document.getElementById("fullname").value = ''
        document.getElementById("email").value = ''
        document.getElementById("password").value = ''

}
       
 }