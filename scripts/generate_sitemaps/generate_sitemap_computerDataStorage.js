const units = [
    "bits",
    "bytes",
    "exabits",
    "exabytes",
    "exbibits",
    "exbibytes",
    "gibibits",
    "gibibytes",
    "gigabits",
    "gigabytes",
    "kibibits",
    "kibibytes",
    "kilobits",
    "kilobytes",
    "mebibits",
    "mebibytes",
    "megabits",
    "megabytes",
    "nibbles",
    "pebibits",
    "pebibytes",
    "petabits",
    "petabytes",
    "tebibits",
    "tebibytes",
    "terabits",
    "terabytes"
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