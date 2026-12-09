const units = [
    "dynes",
    "giganewtons",
    "gramsForce",
    "joulesMeter",
    "kilogramsForce",
    "kilonewtons",
    "kiloponds",
    "kips",
    "meganewtons",
    "micronewtons",
    "millinewtons",
    "nanonewtons",
    "newtons",
    "ouncesForce",
    "ponds",
    "poundals",
    "poundsForce",
    "sthenes",
    "tonsForceLong",
    "tonsForceMetric",
    "tonsForceShort"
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