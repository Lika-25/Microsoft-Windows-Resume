
const quotes = [
    "Ми створюємо світ, де кожна людина на планеті зможе реалізувати свій потенціал. © Білл Гейтс",
    "Microsoft вірить в можливості технологій для трансформації світу і зробити його кращим місцем. © Сатья Наделла, CEO Microsoft",
    "Якщо ми не зробимо це, хтось інший зробить це замість нас. © Білл Гейтс",
    "Велика компанія буде рости, тільки коли вона навчиться думати як мала компанія. © Сатья Наделла",
    "Інновації — це здатність робити прості речі виглядають складно і це зробити з кращою продуктивністю та ефективністю. © Сатья Наделла",
    "У майбутньому буде два типи компаній: ті, які працюють з технологіями та ті, які банкрутують. © Білл Гейтс"
];

function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    const randomQuote = quotes[randomIndex];

    const quoteElement = document.getElementById("quote-of-the-day");

    if (quoteElement) {
        quoteElement.textContent = randomQuote;
    }
}

showRandomQuote();
