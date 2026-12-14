const { preisVon, warenkorbSumme, rabattAnwenden } = require("../src/warenkorb");

test("Käse kostet 4.50 Euro", () => {
  expect(preisVon("kaese")).toBe(4.5);
});
test("Milch kostet 1.20 Euro", () => {
  expect(preisVon("milch")).toBe(1.20);
});

test("Warenkorb mit 2 Kaffee, 1 Käse und 3 Brot", () => {
  expect(warenkorbSumme({ kaffee: 2, kaese: 1, brot: 3 })).toBe(24.50);
});

test("Leerer Warenkorb kostet nichts", () => {
  expect(warenkorbSumme({})).toBe(0);
});

test("Kein Rabatt bei 20 Euro", () => {
  expect(rabattAnwenden(20)).toBe(20);
});

test("10 % Rabatt bei 60 Euro", () => {
  expect(rabattAnwenden(60)).toBe(54);
});
test("4 Äpfel und 1 Milch kosten 3.20 Euro", () => {
  expect(warenkorbSumme({ apfel: 4, milch: 1 })).toBe(3.20);
});
test("Rabatt gibt es auch bei GENAU 50 Euro", () => {
  expect(rabattAnwenden(50)).toBe(45);
});
test("Unbekanntes Produkt wirft einen Fehler", () => {
  expect(() => preisVon("banane")).toThrow();
});
test("Unbekanntes Produkt wirft einen Fehler", () => {
  expect(() => preisVon("pizza")).toThrow();
});
test("Menge 0 wirft einen Fehler", () => {
  expect(() => warenkorbSumme({ brot: ___ })).toThrow();
});