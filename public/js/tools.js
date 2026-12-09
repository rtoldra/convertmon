// Posa en majúscules la primera lletra de la frase
function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

// Posa en format exponencial els nombres, sencers o decimals, de més de 15 xifres
function formatNumber(result, locale) {

    if (
        result !== 0 && (Math.abs(result) < 1e-15 || Math.abs(result) >= 1e15)
    ) {

        const [significand, exponent] =
            result.toExponential(10).split("e");

        return `${new Intl.NumberFormat(locale, {
            maximumFractionDigits: 10
        }).format(Number(significand))}e${exponent}`;
    }

    return new Intl.NumberFormat(locale, {
        maximumFractionDigits: 15
    }).format(result);
}

// Emplena la llista d'unitats de la capcelera
function fillunitslist(unitNames) {

    const unitTexts = [];

                unitNames.forEach(u => {
                    unitTexts.push(capitalize(translations[u]).replace(/\s*\([^)]*\)/g, ""));
                });

                unitsList.innerHTML = unitTexts.join(" · ");
}