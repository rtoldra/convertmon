const units = {
  feetSecond: 0.3048,
  kilometersHour: 0.2777777777777778,
  kilometersSecond: 1000,
  knots: 0.5144444444444444,
  metersSecond: 1,
  micrometersSecond: 0.000001,
  milesHour: 0.44704,
  milesSecond: 1609.344,
  millimetersSecond: 0.001,

  // noves
  mach: 340.29,
  speedOfLight: 299792458
};

const newUnits = [
  "mach",
  "speedOfLight"
];

let output = "";

for (const from of newUnits) {

  for (const to in units) {

    const factor = units[from] / units[to];

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ${factor}, "offset": 0, ` +
      `"category": "speed", ` +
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
      `"category": "speed", ` +
      `"path": "${from}-${to}" },\n`;

  }
}

console.log(output);