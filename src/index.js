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
    let code = str.charCodeAt(char);

    let shifted = String.fromCharCode(((code - 97 + s) % 26) + 97);
  }

}

caesarCipher("xyz");
