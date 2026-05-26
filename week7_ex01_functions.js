function multiply(a, b, c) {
  if (a === b || a === c || b === c) {
    return "Error: All numbers must be different.";
  }
  return a * b * c;
}

const convertToSeconds = function (minutes) {
  return minutes * 60;
};

function fahrenheitToCelsius(temperature) {
  return ((temperature - 32) * 5) / 9;
}

function reverseString(string) {
  return string.split("").reverse().join("");
}

function countVowels(vowelString) {
  let count = 0;
  const vowels = "aeiouAEIOU";
  for (let i = 0; i < vowelString.length; i++) {
    if (vowels.includes(vowelString[i])) {
      count++;
    }
  }
  return count;
}

function isPrime(number) {
  if (number <= 1) {
    return false;
  }
  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      return false;
    }
  }
  return true;
}

console.log("Multiply test unique numbers:", multiply(2, 4, 6));
console.log("Multiply test duplicate numbers:", multiply(4, 4, 6));

let secondsFromMinutes = convertToSeconds(14);
console.log("14 minutes in seconds:", secondsFromMinutes);

let celsius = fahrenheitToCelsius(140);
console.log("140°F in Celsius:", celsius.toFixed(1) + "°C");

console.log("Reversed name:", reverseString("Football"));

console.log("Vowels in 'Liverpool':", countVowels("Liverpool")); // Output: 4

let test1 = isPrime(6);
let test2 = isPrime(14);
let test3 = isPrime(1);
let test4 = isPrime(13);

console.log("Is 6 prime?", test1);
console.log("Is 14 prime?", test2);
console.log("Is 1 prime?", test3);
console.log("Is 13 prime?", test4);
