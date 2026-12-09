const units = [
    "centiliters",
    "cubicCentimeters",
    "cubicFeet",
    "cubicInches",
    "cubicMeters",
    "cubicMillimeters",
    "cupsUS",
    "decaliters",
    "deciliters",
    "gallonsUK",
    "gallonsUS",
    "hectoliters",
    "kiloliters",
    "liters",
    "milliliters",
    "oilBarrels",
    "ouncesUK",
    "ouncesUS",
    "pintsUK",
    "pintsUS",
    "quartsUK",
    "quartsUS",
    "tablespoonsUK",
    "tablespoonsUS",
    "teaspoonsUK",
    "teaspoonsUS"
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