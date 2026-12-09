const units = [
    "bitsPerSecond",
    "bytesPerSecond",
    "exabitsPerSecond",
    "exabytesPerSecond",
    "exbibitsPerSecond",
    "exbibytesPerSecond",
    "gibibitsPerSecond",
    "gibibytesPerSecond",
    "gigabitsPerSecond",
    "gigabytesPerSecond",
    "kibibitsPerSecond",
    "kibibytesPerSecond",
    "kilobitsPerSecond",
    "kilobytesPerSecond",
    "mebibitsPerSecond",
    "mebibytesPerSecond",
    "megabitsPerSecond",
    "megabytesPerSecond",
    "nibblesPerSecond",
    "pebibitsPerSecond",
    "pebibytesPerSecond",
    "petabitsPerSecond",
    "petabytesPerSecond",
    "tebibitsPerSecond",
    "tebibytesPerSecond",
    "terabitsPerSecond",
    "terabytesPerSecond"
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