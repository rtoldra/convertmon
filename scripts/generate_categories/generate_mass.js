const units = {
  atomicMassUnits: 1.66053906660e-27,
  daltons: 1.66053906660e-27,

  carats: 0.0002,
  centigrams: 0.00001,
  decagrams: 0.01,
  decigrams: 0.0001,
  exagrams: 1e15,
  grams: 0.001,
  hectograms: 0.1,
  kilograms: 1,
  metricTons: 1000,
  micrograms: 1e-9,
  milligrams: 1e-6,
  nanograms: 1e-12,
  ounces: 0.028349523125,
  pounds: 0.45359237,
  stones: 6.35029318,

  // noves
  grains: 0.00006479891,
  longTons: 1016.0469088,
  shortTons: 907.18474,
  troyOunces: 0.0311034768,
  troyPounds: 0.3732417216
};

const newUnits = [
  "grains",
  "longTons",
  "shortTons",
  "troyOunces",
  "troyPounds"
];

for (const from of newUnits) {

  for (const to in units) {

    const factor = units[from] / units[to];

    console.log(
      `{ "from": "${from}", "to": "${to}", "factor": ${factor}, "offset": 0, "category": "mass", "path": "${from}-${to}" },`
    );
  }
}

for (const from in units) {

  if (newUnits.includes(from)) continue;

  for (const to of newUnits) {

    const factor = units[from] / units[to];

    console.log(
      `{ "from": "${from}", "to": "${to}", "factor": ${factor}, "offset": 0, "category": "mass", "path": "${from}-${to}" },`
    );
  }
}