function getName(name) {
  if (typeof name !== "string") {
    throw new TypeError("Name must be a string");
  } else if (name.trim().length === 0) {
    throw new Error("Name cannot be empty");
  }
  return name;
}

try {
  let myName = getName("");
  console.log("Success! Name is:", myName);
} catch (error) {
  console.error("Caught an error:", error.message);
}

function checkStudentAge(age) {
  if (typeof age !== "number") {
    throw new TypeError("Age must be a numeric value.");
  }
  if (age < 0 || age > 120) {
    throw new RangeError("Age must be a realistic number between 0 and 120.");
  }
  return age;
}

const myStringHelpers = {
  greet: function (name) {
    return `Hello, ${name}!`;
  },
  shorten: function (text) {
    return text.slice(0, 5) + "...";
  },
  contains: function (sentence, word) {
    return sentence.includes(word);
  },
};

const stringUtils = {
  capitalize: function (text) {
    if (!text) return "";
    else return text.charAt(0).toUpperCase() + text.slice(1);
  },

  truncate: function (text, maxLength) {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  },

  cleanInput: function (text) {
    return text.trim();
  },
};

const arrayUtils = {
  findMax: function (numberArray) {
    if (numberArray.length === 0) return null; // Guard clause for empty arrays
    return Math.max(...numberArray);
  },

  getEvens: function (numberArray) {
    return numberArray.filter(function (num) {
      return num % 2 === 0;
    });
  },

  hasItem: function (targetArray, searchItem) {
    return targetArray.includes(searchItem);
  },
};
