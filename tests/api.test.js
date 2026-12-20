
import { describe, it, expect } from "vitest";
import { normalizeApiUrl, checkAnswer } from "../src/utils.js";

describe("normalizeApiUrl", () => {
    it("удаляет пробелы по краям", () => {
        expect(normalizeApiUrl("  http://localhost:8000  "))
            .toBe("http://localhost:8000");
    });

    it("удаляет слеши в конце адреса", () => {
        expect(normalizeApiUrl("http://localhost:8000///"))
            .toBe("http://localhost:8000");
    });
});

describe("checkAnswer", () => {
    it("принимает правильный ответ", () => {
        expect(checkAnswer("Paris", "Paris")).toBe(true);
    });

    it("игнорирует регистр букв", () => {
        expect(checkAnswer("pArIs", "Paris")).toBe(true);
    });

    it("игнорирует пробелы по краям", () => {
        expect(checkAnswer("  Paris  ", "Paris")).toBe(true);
    });

    it("отклоняет неправильный ответ", () => {
        expect(checkAnswer("London", "Paris")).toBe(false);
    });
});
