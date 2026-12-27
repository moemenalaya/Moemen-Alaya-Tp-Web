// Récupération des éléments HTML
const category = document.getElementById("category");
const value = document.getElementById("value");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const swap = document.getElementById("swap");
const convert = document.getElementById("convert");
const result = document.getElementById("result");

// Unités disponibles
const units = {
    length: ["Kilomètre", "Mètre", "Centimètre"],
    mass: ["Kilogramme", "Gramme", "Tonne"],
    temperature: ["Celsius", "Fahrenheit", "Kelvin"]
};

// Remplir les listes
function updateUnits() {
    const selected = category.value;

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    units[selected].forEach(unit => {
        fromUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
        toUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
    });
}

// Conversion en unité de base
function toBase(val, unit) {

    if (unit === "Kilomètre") return val * 1000;
    if (unit === "Mètre") return val;
    if (unit === "Centimètre") return val / 100;

    if (unit === "Kilogramme") return val * 1000;
    if (unit === "Gramme") return val;
    if (unit === "Tonne") return val * 1000000;

    if (unit === "Celsius") return val;
    if (unit === "Fahrenheit") return (val - 32) * 5 / 9;
    if (unit === "Kelvin") return val - 273.15;
}

// Conversion depuis l'unité de base
function fromBase(val, unit) {

    if (unit === "Kilomètre") return val / 1000;
    if (unit === "Mètre") return val;
    if (unit === "Centimètre") return val * 100;

    if (unit === "Kilogramme") return val / 1000;
    if (unit === "Gramme") return val;
    if (unit === "Tonne") return val / 1000000;

    if (unit === "Celsius") return val;
    if (unit === "Fahrenheit") return (val * 9 / 5) + 32;
    if (unit === "Kelvin") return val + 273.15;
}

// Effectuer la conversion
function convertValue() {

    const number = parseFloat(value.value);

    if (value.value === "" || isNaN(number)) {
        result.textContent = "Veuillez entrer une valeur valide !";
        return;
    }

    const base = toBase(number, fromUnit.value);
    const finalValue = fromBase(base, toUnit.value);

    result.textContent = "Résultat : " + finalValue.toFixed(2);
}

// Changer la catégorie
category.addEventListener("change", updateUnits);

// Inverser les unités
swap.addEventListener("click", function() {
    const temp = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = temp;
});

// Bouton convertir
convert.addEventListener("click", convertValue);

// Initialisation
updateUnits();
