const units = {
  atmospheresPhysical: 101325,
  atmospheresTechnical: 98066.5,
  bars: 100000,

  centimetersOfMercury: 1333.223684,
  centimetersOfWater: 98.0638,

  feetOfMercury: 40636.66,
  feetOfWater: 2989.067,

  hectopascals: 100,

  inchesOfMercury: 3386.389,
  inchesOfWater: 249.0889,

  kgFm2: 9.80665,
  kgFmM2: 9806650,

  kilopascals: 1000,
  megapascals: 1000000,
  millibars: 100,

  millimetersOfMercury: 133.3223684,
  millimetersOfWater: 9.80638,
  millitorrs: 0.1333223684,

  ouncesIn2: 430.92233,

  pascals: 1,

  poundsFt2: 47.880258,
  psi: 6894.75729,

  torrs: 133.3223684,

  // nova
  barye: 0.1
};

const newUnits = [
  "barye"
];

let output = "";

for (const from of newUnits) {

  for (const to in units) {

    const factor = units[from] / units[to];

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ${factor}, "offset": 0, ` +
      `"category": "pressure", ` +
      `"path": "${from}-${to}" },\n`;

  }
}

for (const from in units) {

  if (newUnits.includes(from)) continue;

  for (const to of newUnits) {

    const factor = units[from] / units[to];

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ${factor}, "offset": 0, ` +
      `"category": "pressure", ` +
      `"path": "${from}-${to}" },\n`;

  }
}

console.log(output);