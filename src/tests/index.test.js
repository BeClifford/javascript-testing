import { describe, it, expect } from "vitest";
import {
  capitalizeInitialChar,
  reverseString,
  Calculator,
  caesarCipher,
  analyzeArray,
} from "./src/index.js";

//First Testing: Checking if returned strings have initial Character capitalized
it("should return a string with initial Char capitalized", () => {
  expect(capitalizeInitialChar("kojo")).toBe("Kojo");
});

// Second Testing: should test if string returned is in reverse
it("should return a string with initial Char capitalized", () => {
  expect(reverseString("ama")).toBe("ama");
});

// Third Testing: set of tests to test if opetion function returns correct calcultion
describe("calculation of two number", () => {
  //Addtion
  it("should return the sum of two numbers(a and b)", () => {
    expect(new Calculator(3, 4).add()).toBe(7);
  });

  //Subtraction
  it("should return the difference between two numbers(a and b)", () => {
    expect(new Calculator(10, 4).subtract()).toBe(6);
  });

  //Division
  it("should return the divisible of two numbers(a and b)", () => {
    expect(new Calculator(-6, 2).divide()).toBe(-3);
  });

  //Multiplication
  it("should return the product of two numbers(a and b)", () => {
    expect(new Calculator(-3, 8).multiply()).toBe(-24);
  });
});

describe("caesar cipher", () => {
  it("should return a wrap from z - a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
  });

  it("should return a case sensitive result", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  });

  it("should return result with special char", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });
});

it("should return the average, min, max, and length of an array of numbers", () => {
  const result = analyzeArray([1, 2, 3, 4, 5]);

  expect(result).toEqual({
    average: 3,
    min: 1,
    max: 5,
    length: 5,
  });
});
