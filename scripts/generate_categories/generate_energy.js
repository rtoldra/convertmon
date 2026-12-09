const units = {
  britishThermalUnit: 1055.05585,
  calorieIT: 4.1868,
  calorieNutritional: 4186.8,
  electronvolt: 1.602176634e-19,
  footPoundal: 0.04214011,
  footPoundForce: 1.3558179483314,
  horsepowerHour: 2684519.538,
  joule: 1,
  kilocalorieIT: 4186.8,
  kilojoule: 1000,
  kilowattHour: 3600000,
  megajoule: 1000000,
  quad: 1.055e18,
  thermEurope: 105505585.257348,
  thermie: 4186800,
  thermUS: 105480400,
  tonExplosive: 4184000000,
  wattsecond: 1,

  // noves
  erg: 1e-7,
  wattHour: 3600
};

const newUnits = [
  "erg",
  "wattHour"
];

let output = "";

for (const from of newUnits) {

  for (const to in units) {

    const factor = units[from] / units[to];

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ${factor}, "offset": 0, ` +
      `"category": "energy", ` +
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
      `"category": "energy", ` +
      `"path": "${from}-${to}" },\n`;

  }
}

console.log(output);