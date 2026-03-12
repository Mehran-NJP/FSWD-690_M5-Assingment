//STEP 1: Write a function called halfNumber() that accepts one argument (a number), divide it by 2, and return the result. It should log a string like "Half of 5 is 2.5.".

function halfNumber() {
  num = prompt("Enter a number to be divided by 2:");
  result = num / 2; 
  console.log(`Half of ${num} is ${result}.`);
  alert(`Half of ${num} is ${result}.`);
  return result;
}

// Calling the function to test it
halfNumber();

// --------------------------------------------------------------------------------------------
//STEP 2: Write a function called squareNumber() that accepts one argument (a number), squares that number, and returns the result. It should log a string like "The result of squaring the number 3 is 9.".

function squareNumber() {
  num = prompt("Enter a number to be squared:");
  result = num * num;
  console.log(`The result of squaring the number ${num} is ${result}.`);
  alert(`The result of squaring the number ${num} is ${result}.`);
  return result;
}

// Calling the function to test it
squareNumber();

// --------------------------------------------------------------------------------------------
//STEP 3: Write a function called percentOf() that accepts two numbers, figure out what percent the first number represents of the second number, and return the result. It should log a string like "2 is 50% of 4."
function percentOf() {
  num1 = prompt("Enter the a number to be compared to the number you'll be asked next:");
  num2 = prompt("Enter the another number to be compared to:");
  result = (num1 / num2) * 100;
  console.log(`${num1} is ${result}% of ${num2}.`);
  alert(`${num1} is ${result}% of ${num2}.`);
  return result;
}
// Calling the function to test it
percentOf();   

// --------------------------------------------------------------------------------------------
//STEP 4: Write a function called findModulus() that accepts two numbers. Within the function write a statement that returns the modulus of the first and second parameters. It should log a string like "2 is the modulus of 4 and 10."
function findModulus() {
  num1 = prompt("Enter the a number to be divided by the nummber asked next:");
  num2 = prompt("Enter the another smaller number to be divided to:");
  result = num1 % num2;
  console.log(`${result} is the modulus of ${num1} divided by ${num2}.`);
  alert(`${result} is the modulus of ${num1} divided by ${num2}.`);
  return result;
}
// Calling the function to test it
findModulus();

//STEP 5