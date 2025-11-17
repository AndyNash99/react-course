import { describe, expect, test } from "vitest";
import { add, divide, multiply, subtract } from "./math.helpers";

describe("add", () => {
    test("should add two positive numbers", () => {
        const result = add(1, 1);
        expect(result).toBe(2);
    });

    test("should add two negative numbers", () => {
        const result = add(-2, -4);
        expect(result).toBe(-6);
    });
});

describe("subtract", () => {
    test("should subtract two positive numbers", () => {
        const result = subtract(5, 2);
        expect(result).toBe(3);
    });

    test("should subtract a positive and a negative number", () => {
        const result = subtract(6, 1);
        expect(result).toBe(5);
    });
});

describe("multiply", () => {
    test("should multiply two positive numbers", () => {
        const result = multiply(3, 6);
        expect(result).toBe(18);
    });

    test("should multiply a positive and a negative number", () => {
        const result = multiply(5, -8);
        expect(result).toBe(-40);
    });
});

describe("divide", () => {
    test("should divide two positive numbers", () => {
        const result = divide(4, 2);
        expect(result).toBe(2);
    })
});
