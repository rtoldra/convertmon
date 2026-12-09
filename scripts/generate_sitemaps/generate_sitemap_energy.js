const units = [
    "britishThermalUnits",
    "caloriesIT",
    "caloriesNutritional",
    "electronvolts",
    "ergs",
    "feetPoundal",
    "feetPoundForce",
    "horsepowerHour",
    "joules",
    "kilocaloriesIT",
    "kilojoules",
    "kilowattsHour",
    "megajoules",
    "quads",
    "thermsEurope",
    "thermies",
    "thermsUS",
    "tonsExplosive",
    "wattsHour",
    "wattsSecond"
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