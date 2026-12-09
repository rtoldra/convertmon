const units = [
    "atmospheresPhysical",
    "atmospheresTechnical",
    "bars",
    "barye",
    "centimetersOfMercury",
    "centimetersOfWater",
    "feetOfMercury",
    "feetOfWater",
    "hectopascals",
    "inchesOfMercury",
    "inchesOfWater",
    "kilogramsForcePerSquareMeter",
    "kilogramsForcePerSquareMillimeter",
    "kilopascals",
    "megapascals",
    "millibars",
    "millimetersOfMercury",
    "millimetersOfWater",
    "millitorrs",
    "ouncesPerSquareInch",
    "pascals",
    "poundsPerSquareFoot",
    "psi",
    "torrs"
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