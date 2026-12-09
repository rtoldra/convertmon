const units = [
    "abamperes",
    "amperes",
    "biots",
    "coulombsPerSecond",
    "deciamperes",
    "electrostaticUnitsOfCurrent",
    "gaussianElectricCurrent",
    "gigaamperes",
    "kiloamperes",
    "megaamperes",
    "microamperes",
    "milliamperes",
    "nanoamperes"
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