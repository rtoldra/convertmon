const units = [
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
    "milesPerLiter",
    "nauticalMilesPerGallonUS",
    "nauticalMilesPerLiter"
];

let sitemap = "";

for (const from of units) {

    sitemap += `\n<!-- ${from} -->\n\n`;

    for (const to of units) {

        if (from === to) continue;

        sitemap += `<url>
    <loc>https://convertmon.com/eng/unit/${from}-${to}</loc>
</url>

`;
    }
}

console.log(sitemap);