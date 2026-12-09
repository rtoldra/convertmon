const units = {
  gallonsPer100MilesUK: 0.028248093633182217,
  gallonsPer100MilesUS: 0.02352145833333333,
  gallonsUSPerKm: 3.785411784,

  litersPer10Km: 0.1,
  litersPer100Km: 0.01,
  litersPerKm: 1,

  litersPerMileUS: 0.621371192237334,
  litersPerNauticalMile: 0.5399568034557235
};

const newUnits = [
  "gallonsPer100MilesUK",
  "gallonsPer100MilesUS",
  "gallonsUSPerKm",
  "litersPer10Km",
  "litersPer100Km",
  "litersPerKm",
  "litersPerMileUS",
  "litersPerNauticalMile"
];

let output = "";

for (const from of newUnits) {
  for (const to of newUnits) {
    const factor = units[from] / units[to];

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ${factor}, "offset": 0, ` +
      `"category": "fuelConsumption", ` +
      `"path": "${from}-${to}" },\n`;
  }
}

console.log(output);