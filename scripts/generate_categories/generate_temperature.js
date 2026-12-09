const units = [
  "celsius",
  "delisle",
  "fahrenheit",
  "kelvin",
  "rankine",
  "reaumur",
  "romer"
];

const newUnits = [
  "delisle",
  "romer"
];

let output = "";

for (const from of newUnits) {

  for (const to of units) {

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ?, "offset": ?, ` +
      `"category": "temperature", ` +
      `"path": "${from}-${to}" },\n`;
  }
}

for (const from of units) {

  if (newUnits.includes(from)) continue;

  for (const to of newUnits) {

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ?, "offset": ?, ` +
      `"category": "temperature", ` +
      `"path": "${from}-${to}" },\n`;
  }
}

console.log(output);