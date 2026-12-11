// Problem 1: Swap Two Variables  [Easy]

function swap(a, b) {
  [a, b]=[b, a];
  return [a, b]
  
}
console.log(swap(50, 20));


//  Problem 2: Check Even or Odd[Easy]


function evenOddCheck(num) {
  if (num % 2 == 0) {
    return "Even Number";
  }
  else { 
    return "Odd Number";
  }
  
}

console.log(evenOddCheck(30));
console.log(evenOddCheck(7));

// Problem 3: Find the Largest of Three Numbers[Easy]

function findLargest(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  }
  else if (b >= a && b >= c) {
    return b;

  }
  else { 
    return c;
  } 
}
console.log(findLargest(2, 10, 1));

// Problem 4: Celsius to Fahrenheit[Easy]

function celsiusToFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
  
}
console.log(celsiusToFahrenheit(50));



// Problem 5: Check Positive, Negative or Zero[Easy]

function checkNumber(num) {
  if (num > 0) {
    return "positive Number";
  }
  else if (num < 0) {
    return "Negative Number"

  }
  else { 
    return "Zero";
  }
  
}

console.log(checkNumber(-10));