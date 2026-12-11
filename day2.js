// Problem 6: Reverse a String[Easy]

function reverseStr(str) {
  return str.split("").reverse().join("")
  
}

console.log(reverseStr("Samia"));


// Problem 7: Count Vowels in a String[Easy]


function countVowels(str) {
  let count = 0;
  for (let chart of str.toLowerCase()) {
    if ("aeiou".includes(chart)) { 
      count++;
    }
  }
  return count;
  
}
console.log(countVowels("Bangladesh"));