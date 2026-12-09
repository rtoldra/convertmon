const units = [
    "acres",
    "ares",
    "centiares",
    "decares",
    "hectares",
    "squareCentimeters",
    "squareFeet",
    "squareInches",
    "squareKilometers",
    "squareMeters",
    "squareMicrometers",
    "squareMiles",
    "squareMillimeters",
    "squareNanometers",
    "squareRods",
    "squareYards"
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