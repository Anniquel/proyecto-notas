const { media, aprobado, calificacion } = require("../src/notas");

describe("media", () => {
  test("calcula la media de varias notas", () => {
    expect(media([5, 7, 9])).toBe(8);
  });

  test("redondea a dos decimales", () => {
    expect(media([5, 6, 6])).toBe(5.67);
  });

  test("acepta los extremos 0 y 10", () => {
    expect(media([0, 10])).toBe(5);
  });

  test("lanza error con un array vacío", () => {
    expect(() => media([])).toThrow("Hace falta al menos una nota");
  });

  test("lanza error si no recibe un array", () => {
    expect(() => media("7")).toThrow("Hace falta al menos una nota");
  });

  test("lanza error si alguna nota está fuera de rango", () => {
    expect(() => media([5, 11])).toThrow("entre 0 y 10");
  });
});

describe("aprobado", () => {
  test("un 4,9 no es un aprobado", () => {
    expect(aprobado(4.9)).toBe(false);
  });

  test("10 es aprobado", () => {
    expect(aprobado(10)).toBe(true);
  });

  test("lanza error una nota negativa", () => {
    expect(() => aprobado(-1)).toThrow();
  });

  test("un 7,5 es un notable", () => {
    expect(calificacion(7.5)).toBe("Notable");
  });
});

describe("calificacion", () => {
  test.each([
    [0, "Suspenso"],
    [4.9, "Suspenso"],
    [5, "Aprobado"],
    [5.9, "Aprobado"],
    [6, "Bien"],
    [6.9, "Bien"],
    [7, "Notable"],
    [8.9, "Notable"],
    [9, "Sobresaliente"],
    [10, "Sobresaliente"],
  ])("la nota %p es %s", (nota, esperado) => {
    expect(calificacion(nota)).toBe(esperado);
  });

  test.each([
    ["texto", "abc"],
    ["NaN", NaN],
    ["undefined", undefined],
    ["mayor que 10", 10.1],
    ["menor que 0", -0.1],
  ])("lanza error con una nota inválida (%s)", (_nombre, valor) => {
    expect(() => calificacion(valor)).toThrow(
      "La nota debe ser un número entre 0 y 10",
    );
  });
});
