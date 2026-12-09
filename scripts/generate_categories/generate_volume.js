const units = {
  centilitres: 0.01,
  cubicCentimeters: 0.001,
  cubicFeet: 28.316846592,
  cubicInches: 0.016387064,
  cubicMeters: 1000,
  cubicMillimeters: 0.000001,
  cupsUS: 0.2365882365,
  decilitres: 0.1,
  gallonsUK: 4.54609,
  gallonsUS: 3.785411784,
  hectolitres: 100,
  litres: 1,
  milliliters: 0.001,
  ouncesUK: 0.0284130625,
  ouncesUS: 0.0295735295625,
  pintsUK: 0.56826125,
  pintsUS: 0.473176473,
  quartsUK: 1.1365225,
  quartsUS: 0.946352946,
  tablespoonsUK: 0.0177581640625,
  tablespoonsUS: 0.01478676478125,
  teaspoonsUK: 0.005919388020833,
  teaspoonsUS: 0.00492892159375,

  // noves
  decalitres: 10,
  kilolitres: 1000,
  oilBarrels: 158.987294928
};

const newUnits = [
  "decalitres",
  "kilolitres",
  "oilBarrels"
];

for (const from of newUnits) {

  for (const to in units) {

    const factor = units[from] / units[to];

    console.log(
      `{ "from": "${from}", "to": "${to}", "factor": ${factor}, "offset": 0, "category": "volume", "path": "${from}-${to}" },`
    );

  }
}

for (const from in units) {

  if (newUnits.includes(from)) continue;

  for (const to of newUnits) {

    const factor = units[from] / units[to];

    console.log(
      `{ "from": "${from}", "to": "${to}", "factor": ${factor}, "offset": 0, "category": "volume", "path": "${from}-${to}" },`
    );

  }
}