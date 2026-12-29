import { describe, it, expect } from "vitest";

const calcTotalCredite = (form) =>
  form.reduce((s, i) => s + i.credite, 0);

const calcNotaFinala = (form) => {
  const totalCredite = calcTotalCredite(form);
  return form.length
    ? form.reduce((s, i) => s + i.nota * i.credite, 0) / totalCredite
    : null;
};

const calcPondereFinala = (form) => {
  const totalCredite = calcTotalCredite(form);
  return form.length
    ? form.reduce((s, i) => s + i.pondere * i.credite, 0) / totalCredite
    : null;
};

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