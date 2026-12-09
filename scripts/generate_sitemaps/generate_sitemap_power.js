const units = [
    "boilerHorsepower",
    "btuITPerHour",
    "btuTHPerHour",
    "caloriesITPerHour",
    "caloriesTHPerHour",
    "electricalHorsepower",
    "ergsPerHour",
    "footPoundsForcePerMinute",
    "footPoundsForcePerSecond",
    "gigawatts",
    "horsepower",
    "joulesPerSecond",
    "kilojoulesPerHour",
    "kilowatts",
    "megawatts",
    "metricHorsepower",
    "milliwatts",
    "newtonMetersPerSecond",
    "tonsRefrigeration",
    "watts"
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