const units = {
  centimeters: 0.01,
  fathoms: 1.8288,
  feet: 0.3048,
  inches: 0.0254,
  kilometers: 1000,
  lightHours: 1079252848800,
  lightMinutes: 17987547480,
  lightSeconds: 299792458,
  lightYears: 9460730472580800,
  meters: 1,
  micrometers: 0.000001,
  miles: 1609.344,
  millimeters: 0.001,
  nanometers: 0.000000001,
  nauticalMiles: 1852,
  yards: 0.9144,

  angstrom: 0.0000000001,
  astronomicalUnit: 149597870700,
  parsec: 30856775814913673
};

const newUnits = [
  "angstrom",
  "astronomicalUnit",
  "parsec"
];

for (const from of newUnits) {

  for (const to in units) {

    const factor = units[from] / units[to];

    console.log(
      `{ "from": "${from}", "to": "${to}", "factor": ${factor}, "offset": 0, "category": "length", "path": "${from}-${to}" },`
    );
  }
}

for (const from in units) {

  if (newUnits.includes(from)) continue;

  for (const to of newUnits) {

    const factor = units[from] / units[to];

    console.log(
      `{ "from": "${from}", "to": "${to}", "factor": ${factor}, "offset": 0, "category": "length", "path": "${from}-${to}" },`
    );
  }
}