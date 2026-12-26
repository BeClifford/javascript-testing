export function capitalizeInitialChar(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

export class Calculator {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }

  add() {
    return this.a + this.b;
  }

  subtract() {
    return this.a - this.b;
  }

  divide() {
    return this.a / this.b;
  }

  multiply() {
    return this.a * this.b;
  }
}

export function caesarCipher(str, s = 3) {
  let res = "";

  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    let code = char.charCodeAt(0);

    if (code >= 65 && code <= 90) {
      let ch = String.fromCharCode(((code + s - 65) % 26) + 65);
      res += ch;
    } else if (code >= 97 && code <= 122) {
      let ch = String.fromCharCode(((code + s - 97) % 26) + 97);
      res += ch;
    } else {
      res += char;
    }
  }

  return res;
}

export function analyzeArray(nums) {
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  const length = nums.length;
  const sum = nums.reduce((total, current) => total + current, 0);
  const average = sum / length;

  const object = {
    average,
    min,
    max,
    length,
  };

  return object;
}

console.log(analyzeArray([1, 2, 3, 4, 5, 6]));


async function fetchBibleVerse () {
  try {
    const response = await fetch("https://bible-api.com/BOOK+CHAPTER:VERSE")
    const data = await response.json
    console.log(data)

  }

}