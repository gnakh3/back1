// 1
function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

// 2
function reverseString(str) {
  return str.split("").reverse().join("");
}

// 3
function countWords(sentence) {
  return sentence.trim().split(/\s+/).length;
}

// 4
function countVowels(word) {
  let vowels = "aeiouAEIOUაეიოუ";
  let count = 0;

  for (let char of word) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

// 5
function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }

  return result;
}

// 6
function sumEvenNumbers(num) {
  let sum = 0;

  for (let i = 0; i <= num; i++) {
    if (i % 2 === 0) {
      sum += i;
    }
  }

  return sum;
}

// 7
function getGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "E";
  } else {
    return "F";
  }
}

// 8
function checkPassword(password) {
  let hasNumber = /\d/.test(password);
  let hasCapital = /[A-Z]/.test(password);
  let isLongEnough = password.length > 8;

  return isLongEnough && hasNumber && hasCapital;
}

console.log(celsiusToFahrenheit(25)); 
console.log(reverseString("hello")); 
console.log(countWords("Hello my friend")); 
console.log(countVowels("memikvarsludi"));
console.log(factorial(5)); 
console.log(sumEvenNumbers(10)); 
console.log(getGrade(85)); 
console.log(checkPassword("Gigi12345")); 