const units = [
    "atomicMassUnits",
    "daltons",
    "carats",
    "centigrams",
    "decagrams",
    "decigrams",
    "exagrams",
    "grains",
    "grams",
    "hectograms",
    "kilograms",
    "longTons",
    "metricTons",
    "micrograms",
    "milligrams",
    "nanograms",
    "ounces",
    "pounds",
    "shortTons",
    "stones",
    "troyOunces",
    "troyPounds"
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