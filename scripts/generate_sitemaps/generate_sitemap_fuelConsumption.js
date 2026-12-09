const units = [
    "gallonsUKPer100Miles",
    "gallonsUSPer100Miles",
    "gallonsUSPerKm",
    "litersPer10Km",
    "litersPer100Km",
    "litersPerKm",
    "litersPerMile",
    "litersPerNauticalMile"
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