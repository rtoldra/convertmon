const units = {
  bits: 0.125,
  bytes: 1,

  kilobits: 125,
  kilobytes: 1000,

  kibibits: 128,
  kibibytes: 1024,

  megabits: 125000,
  megabytes: 1000000,

  mebibits: 131072,
  mebibytes: 1048576,

  gigabits: 125000000,
  gigabytes: 1000000000,

  gibibits: 134217728,
  gibibytes: 1073741824,

  terabits: 125000000000,
  terabytes: 1000000000000,

  tebibits: 137438953472,
  tebibytes: 1099511627776,

  petabits: 125000000000000,
  petabytes: 1000000000000000,

  pebibits: 140737488355328,
  pebibytes: 1125899906842624,

  exabits: 125000000000000000,
  exabytes: 1000000000000000000,

  exbibits: 144115188075855872,
  exbibytes: 1152921504606846976,

  nibbles: 0.5
};

const newUnits = [
  "exabits",
  "exbibits",
  "exbibytes",
  "gibibytes",
  "kibibytes",
  "mebibytes",
  "pebibits",
  "pebibytes",
  "petabits",
  "tebibits",
  "tebibytes",
  "terabits"
];

let output = "";

for (const from of newUnits) {

  for (const to in units) {

    const factor = units[from] / units[to];

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ${factor}, "offset": 0, ` +
      `"category": "computerDataStorage", ` +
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
      `"category": "computerDataStorage", ` +
      `"path": "${from}-${to}" },\n`;

  }
}

console.log(output);