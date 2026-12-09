const units = {
  bitsPerSecond: 0.125,
  bytesPerSecond: 1,

  kilobitsPerSecond: 125,
  kilobytesPerSecond: 1000,

  kibibitsPerSecond: 128,
  kibibytesPerSecond: 1024,

  megabitsPerSecond: 125000,
  megabytesPerSecond: 1000000,

  mebibitsPerSecond: 131072,
  mebibytesPerSecond: 1048576,

  gigabitsPerSecond: 125000000,
  gigabytesPerSecond: 1000000000,

  gibibitsPerSecond: 134217728,
  gibibytesPerSecond: 1073741824,

  terabitsPerSecond: 125000000000,
  terabytesPerSecond: 1000000000000,

  tebibitsPerSecond: 137438953472,
  tebibytesPerSecond: 1099511627776,

  petabitsPerSecond: 125000000000000,
  petabytesPerSecond: 1000000000000000,

  pebibitsPerSecond: 140737488355328,
  pebibytesPerSecond: 1125899906842624,

  exabitsPerSecond: 125000000000000000,
  exabytesPerSecond: 1000000000000000000,

  exbibitsPerSecond: 144115188075855872,
  exbibytesPerSecond: 1152921504606846976,

  nibblesPerSecond: 0.5
};

const newUnits = [
  "exabitsPerSecond",
  "exabytesPerSecond",
  "exbibitsPerSecond",
  "exbibytesPerSecond",
  "nibblesPerSecond",
  "pebibitsPerSecond",
  "pebibytesPerSecond",
  "petabitsPerSecond",
  "petabytesPerSecond"
];

let output = "";

for (const from of newUnits) {

  for (const to in units) {

    const factor = units[from] / units[to];

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ${factor}, "offset": 0, ` +
      `"category": "bandwidth", ` +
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
      `"category": "bandwidth", ` +
      `"path": "${from}-${to}" },\n`;

  }
}

console.log(output);