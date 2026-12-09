const units = {
  centuries: 3155760000,
  days: 86400,
  decades: 315576000,
  hours: 3600,

  microseconds: 0.000001,
  milliseconds: 0.001,
  minutes: 60,
  months: 2629800,
  nanoseconds: 1e-9,

  seconds: 1,

  weeks: 604800,
  years: 31557600,

  // noves
  femtoseconds: 1e-15,
  picoseconds: 1e-12
};

const newUnits = [
  "femtoseconds",
  "picoseconds"
];

let output = "";

for (const from of newUnits) {

  for (const to in units) {

    const factor = units[from] / units[to];

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ${factor}, "offset": 0, ` +
      `"category": "time", ` +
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
      `"category": "time", ` +
      `"path": "${from}-${to}" },\n`;

  }
}

console.log(output);