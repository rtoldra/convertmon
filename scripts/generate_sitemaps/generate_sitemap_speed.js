const units = [
    "feetPerSecond",
    "kilometersPerHour",
    "kilometersPerSecond",
    "knots",
    "mach",
    "metersPerSecond",
    "micrometersPerSecond",
    "milesPerHour",
    "milesPerSecond",
    "millimetersPerSecond",
    "speedOfLight"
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