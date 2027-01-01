import { describe, it, expect } from "vitest";

import { calcPondere, calcNotaFinala, calcPondereFinala } from "../utils/calculator.js";


describe("Grade Calculator - calculele din Home.jsx", () => {
  it("calculeaza corect nota finala și ponderea finala pentru 2 materii", () => {
    const form = [
      { materie: "Matematica", nota: 10, credite: 6, pondere: calcPondere(10) },
      { materie: "Engleza", nota: 8, credite: 4, pondere: calcPondere(8) },
    ];

    expect(calcNotaFinala(form)).toBeCloseTo(9.2);
    expect(calcPondereFinala(form)).toBeCloseTo(92);
  });

  it("returneaza null cand lista este goala", () => {
    expect(calcNotaFinala([])).toBeNull();
    expect(calcPondereFinala([])).toBeNull();
  });
});