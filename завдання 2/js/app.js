let age = Number(prompt("Введіть ваш вік:"));

if (age < 0 || age > 120) {
    alert("Помилка: нереальний вік");
} else {
    let result = age >= 16
        ? "Доступ дозволено"
        : "Доступ заборонено";

    alert(result);
}