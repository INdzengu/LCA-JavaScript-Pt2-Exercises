function sum(number) {
  let sum = 0;
  if (number % 1 === 0) {
    for (let i = 0; i <= number; i++) {
      sum += i;
    }
    return sum;
  } else {
    return "The value passed is not a number.";
  }
}

console.log("Sum of 5: " + sum(5));
console.log("Sum of 1.5: " + sum(1.5));

function factorial(number) {
  if (number % 1 !== 0 || number < 0) {
    return "Please provide a positive whole number.";
  }

  let result = number;
  for (let i = number - 1; i > 0; i--) {
    result *= i;
  }
  return result;
}

console.log("Factorial of 4: " + factorial(4));
console.log("Factorial of 1.5: " + factorial(1.5));

function funkyMath(...args) {
  let key = args.length;
  let sum = 0;
  switch (key) {
    case 2:
      sum = args[1] - args[0];
      break;
    case 3:
      sum = args[0] + args[1] + args[2];
      break;
    case 4:
      sum = (args[0] + args[1]) / (args[2] + args[3]);
      break;
    default:
      sum = "No operation for this number of arguments.";
  }
  return sum;
}
console.log("Funky Math with 2 args: " + funkyMath(5, 3));
console.log("Funky Math with 3 args: " + funkyMath(1, 2, 3));
console.log("Funky Math with 4 args: " + funkyMath(8, 2, 3, 5));
console.log("Funky Math with 5 args: " + funkyMath(1, 2, 3, 4, 5));

let arrayOdd = [1, 2, 33, 45, 6, 44];
let newArray = [];
for (const i of arrayOdd) {
  if (i % 2 !== 0) {
    newArray.push(i);
    for (let j = 0; j < newArray.length; j++) {
      if (newArray[j] > newArray[j + 1]) {
        [newArray[j], newArray[j + 1]] = [newArray[j + 1], newArray[j]];
      }
    }
    console.log("Odd number: " + i);
  }
}
console.log("Sorted odd numbers: " + newArray);

const me = {
  firstname: "Iviwe",
  lastname: "Ndzengu",
  age: 21,
  favouritecolour: "Pink",
  dreamcar: "Porsche",
  favouriteFood: function () {
    return "My favourite food is rice and chicken.";
  },
};

delete me.age;
console.log(me);
