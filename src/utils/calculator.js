export const calcPondere = (nota) => (nota / 10) * 100;

const calcTotalCredite = (form) => form.reduce((s, i) => s + i.credite, 0);

export const calcNotaFinala = (form) =>
  form.length
    ? form.reduce((s, i) => s + i.nota * i.credite, 0) / calcTotalCredite(form)
    : null;

export const calcPondereFinala = (form) =>
  form.length
    ? form.reduce((s, i) => s + i.pondere * i.credite, 0) / calcTotalCredite(form)
    : null;