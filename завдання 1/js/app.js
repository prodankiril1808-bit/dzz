let drink = Number(prompt(
    "Виберіть напій:\n1 — Кава\n2 — Чай\n3 — Сік"
));

let money = Number(prompt("Введіть кількість грошей:"));

let price;

switch (drink) {
    case 1:
        price = 30;
        break;

    case 2:
        price = 20;
        break;

    case 3:
        price = 25;
        break;

    default:
        alert("Помилка: такого напою немає");
}

if (price !== undefined) {
    if (money >= price) {
        let change = money - price;

        alert(
            "Решта: " + change + " грн\n" +
            "Напій готується"
        );
    } else {
        alert("Недостатньо коштів");
    }
}