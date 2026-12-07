// Лабораторна робота №9
// Ініціалізація змінних. Робота з JavaScript в консолі браузера
// Виконання: відкрити DevTools (F12) -> Console.

console.log("=== Лабораторна робота №9 ===");

// ------------------------------------------------------------
// Завдання 1
// Передбачте результат виконання, потім запустіть код та поясніть його.
// ------------------------------------------------------------
console.log("\n--- Завдання 1: hoisting (var / let / const) ---");

try {
    // console.log(a); // ?
    // var a = 10;
    // console.log(b); // ?
    // let b = 20;
    // console.log(c); // ?
    // const c = 30;

    // Демонстрація (еквівалентна по суті, але без зупинки виконання файлу):
    console.log("a до оголошення (var):", a); // undefined
    var a = 10;

    try {
        console.log(b); // ReferenceError
        let b = 20;
    } catch (error) {
        console.log("b до оголошення (let):", error.name + " — " + error.message);
        // ReferenceError — Cannot access 'b' before initialization
    }

    try {
        console.log(c); // ReferenceError
        const c = 30;
    } catch (error) {
        console.log("c до оголошення (const):", error.name + " — " + error.message);
        // ReferenceError — Cannot access 'c' before initialization
    }
} catch (error) {
    console.log("Помилка у завданні 1:", error.message);
}

// Пояснення:
// - var "піднімається" (hoisting) і до присвоєння має значення undefined.
// - let/const теж піднімаються, але знаходяться у TDZ (temporal dead zone)
//   до рядка ініціалізації, тому звернення до них дає ReferenceError.

// ------------------------------------------------------------
// Завдання 2
// Передбачте, які змінні будуть доступні після if-блоку.
// ------------------------------------------------------------
console.log("\n--- Завдання 2: область видимості (scope) ---");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }

    console.log("x після if-блоку:", x); // 5

    try {
        console.log(y); // ?
    } catch (error) {
        console.log("y після if-блоку:", error.name + " — " + error.message);
        // ReferenceError — y is not defined
    }

    try {
        console.log(z); // ?
    } catch (error) {
        console.log("z після if-блоку:", error.name + " — " + error.message);
        // ReferenceError — z is not defined
    }
}

testScope();

// Пояснення:
// - var має функціональну область видимості, тому x доступна після if.
// - let і const мають блокову область видимості (лише всередині { }),
//   тому y і z за межами блоку if недоступні.

// ------------------------------------------------------------
// Завдання 3
// Передбачте результати виконання коду.
// ------------------------------------------------------------
console.log("\n--- Завдання 3: приведення типів ---");

console.log('5 + "5" =', 5 + "5");                 // "55"
console.log('"5" - 2 =', "5" - 2);                 // 3
console.log("true + false =", true + false);       // 1
console.log("null + 1 =", null + 1);               // 1
console.log("undefined + 1 =", undefined + 1);     // NaN
console.log("0 == false =", 0 == false);           // true
console.log("0 === false =", 0 === false);         // false

// Пояснення:
// - "+" з рядком виконує конкатенацію: 5 + "5" -> "55".
// - "-" змушує JS перетворити рядок на число: "5" - 2 -> 3.
// - true -> 1, false -> 0, тому true + false = 1.
// - null при числовому перетворенні стає 0: null + 1 = 1.
// - undefined при числовому перетворенні стає NaN: undefined + 1 = NaN.
// - == порівнює з приведенням типів (0 == false -> true).
// - === порівнює без приведення типів (number !== boolean -> false).

// ------------------------------------------------------------
// Завдання 4
// 1. Запустіть код, поясніть результати.
// 2. Використовуйте Object.freeze(), щоб зробити person незмінним.
// ------------------------------------------------------------
console.log("\n--- Завдання 4: const-об'єкт та Object.freeze() ---");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";
console.log("person після змін властивостей:", person);
// { name: "John", age: 31, city: "New York" }

try {
    person = { name: "Alice", age: 25 }; // Чи спрацює? -> ні, TypeError
} catch (error) {
    console.log("Переприсвоєння const person:", error.name + " — " + error.message);
    // TypeError: Assignment to constant variable.
}

// 2. Object.freeze() - робимо об'єкт незмінним.
const frozenPerson = Object.freeze({
    name: "John",
    age: 30
});

frozenPerson.age = 31;          // не зміниться (у strict mode був би TypeError)
frozenPerson.city = "New York";  // не додасться
delete frozenPerson.name;        // не видалиться

console.log("frozenPerson після спроб змін:", frozenPerson);
console.log("Object.isFrozen(frozenPerson):", Object.isFrozen(frozenPerson));

// Пояснення:
// - const забороняє переприсвоювати саму змінну, але НЕ забороняє змінювати
//   властивості об'єкта, на який вона посилається.
// - Object.freeze() забороняє додавання, зміну та видалення властивостей об'єкта.

// ------------------------------------------------------------
// Завдання 5
// Реалізуйте функцію checkType(value), яка визначає тип переданого значення.
// ------------------------------------------------------------
console.log("\n--- Завдання 5: функція checkType(value) ---");

function checkType(value) {
    // Використовуємо typeof для визначення типу значення.
    // Для null typeof повертає "object" (відома особливість JavaScript).
    return typeof value;
}

console.log("checkType(10):", checkType(10));           // "number"
console.log('checkType("Hello"):', checkType("Hello")); // "string"
console.log("checkType(null):", checkType(null));       // "object"
console.log("checkType(undefined):", checkType(undefined)); // "undefined"
console.log("checkType(true):", checkType(true));       // "boolean"
console.log("checkType({}):", checkType({}));           // "object"
console.log("checkType([1,2]):", checkType([1, 2]));    // "object"
console.log("checkType(function(){}):", checkType(function () {})); // "function"

console.log("\n=== Кінець лабораторної роботи №9 ===");
