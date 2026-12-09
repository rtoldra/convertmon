const units = {
  kilometersPerGallonUK: 219969.24829908778, // 1000 m / 0.00454609 m³
  kilometersPerGallonUS: 264172.0523581484,  // 1000 m / 0.003785411784 m³
  kilometersPerLiter: 1000000,               // 1000 m / 0.001 m³

  metersPerCubicCentimeter: 1000000,         // 1 m / 1e-6 m³
  metersPerCubicFoot: 35.314666721488585,    // 1 m / 0.3048³ m³
  metersPerCubicInch: 61023.74409473229,     // 1 m / 0.0254³ m³
  metersPerCubicMeter: 1,
  metersPerCubicYard: 1.3079506193143922,    // 1 m / 0.9144³ m³

  metersPerCupUK: 3519.5079727854045,        // 1 m / (1/16 gal UK en m³)
  metersPerCupUS: 4226.752837730374,         // 1 m / (1/16 gal US en m³)

  metersPerLiter: 1000,                      // 1 m / 0.001 m³

  metersPerPintUK: 1759.7539863927022,       // 1 m / (1/8 gal UK en m³)
  metersPerPintUS: 2113.376418865187,        // 1 m / (1/8 gal US en m³)

  metersPerQuartUK: 879.8769931963511,       // 1 m / (1/4 gal UK en m³)
  metersPerQuartUS: 1056.6882094325936,      // 1 m / (1/4 gal US en m³)

  milesPerGallonUK: 354006.1899346471,       // 1609.344 m / 0.00454609 m³
  milesPerGallonUS: 425143.707430272,        // 1609.344 m / 0.003785411784 m³

  milesUSPerLitre: 1609344,                  // 1609.344 m / 0.001 m³

  nauticalMilesPerGallonUS: 489246.64096729085, // 1852 m / 0.003785411784 m³
  nauticalMilesPerLitre: 1852000                // 1852 m / 0.001 m³
};

const newUnits = [
  "kilometersPerGallonUK",
  "kilometersPerGallonUS",
  "kilometersPerLiter",
  "metersPerCubicCentimeter",
  "metersPerCubicFoot",
  "metersPerCubicInch",
  "metersPerCubicMeter",
  "metersPerCubicYard",
  "metersPerCupUK",
  "metersPerCupUS",
  "metersPerLiter",
  "metersPerPintUK",
  "metersPerPintUS",
  "metersPerQuartUK",
  "metersPerQuartUS",
  "milesPerGallonUK",
  "milesPerGallonUS",
  "milesUSPerLitre",
  "nauticalMilesPerGallonUS",
  "nauticalMilesPerLitre"
];

let output = "";

for (const from of newUnits) {
  for (const to of newUnits) {
    const factor = units[from] / units[to];

    output +=
      `{ "from": "${from}", "to": "${to}", ` +
      `"factor": ${factor}, "offset": 0, ` +
      `"category": "fuelEfficiency", ` +
      `"path": "${from}-${to}" },\n`;
  }
}

console.log(output);