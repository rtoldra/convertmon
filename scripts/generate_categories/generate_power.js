const units = {
  boilerHorsepower: 9809.5,

  btuITPerHour: 0.29307107,
  btuTHPerHour: 0.292875,

  caloriesITPerHour: 0.001163,
  caloriesTHPerHour: 0.0011622222222222,

  electricalHorsepower: 746,

  ergsPerHour: 2.7777777777777777e-11,

  footPoundsForcePerMinute: 0.022596965805523,
  footPoundsForcePerSecond: 1.3558179483314,

  gigawatts: 1000000000,

  horsepower: 745.6998715822702,

  joulesPerSecond: 1,

  kilojoulesPerHour: 0.2777777777777778,
  kilowatts: 1000,

  megawatts: 1000000,

  metricHorsepower: 735.49875,
  milliwatts: 0.001,

  newtonMetersPerSecond: 1,

  tonsRefrigeration: 3516.8528420667,

  watts: 1
};

const newUnits = Object.keys(units);

let output = "";

for (const from of newUnits) {

  for (const to of newUnits) {

    const factor = units[from] / units[to];

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ${factor}, "offset": 0, ` +
      `"category": "power", ` +
      `"path": "${from}-${to}" },\n`;

  }
}

console.log(output);