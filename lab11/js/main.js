// Лабораторна робота №11
// Робота з функціями та функціональними виразами у JavaScript (варіант 2)
// Завдання: findMax, subtract, sqrt, geometricProgression, createDivider, processSet.

(function () {
    "use strict";

    var out = {
        1: document.getElementById("out1"),
        2: document.getElementById("out2"),
        3: document.getElementById("out3"),
        4: document.getElementById("out4"),
        5: document.getElementById("out5"),
        6: document.getElementById("out6")
    };

    // ------------------------------------------------------------
    // Спільні допоміжні функції
    // ------------------------------------------------------------
    function writeOutput(element, text) {
        if (!element) return;
        element.textContent = text;
    }

    function log(message) {
        console.log(message);
    }

    function formatNumber(value) {
        if (typeof value !== "number" || !Number.isFinite(value)) return String(value);
        return String(Number(value.toFixed(6)));
    }

    function readNumber(message, defaultValue) {
        var raw = prompt(message, defaultValue);
        if (raw === null) return null;

        var value = Number(raw.trim());
        if (!Number.isFinite(value)) {
            alert("Помилка: потрібно ввести число.");
            return null;
        }
        return value;
    }

    // ------------------------------------------------------------
    // Завдання 1. Іменована функція findMax(a, b)
    // ------------------------------------------------------------
    function findMax(a, b) {
        return a > b ? a : b;
    }

    // Демонстрація: функція доступна до оголошення завдяки hoisting.
    log("=== Лабораторна робота №11 ===");
    log("Завдання 1: findMax(3, 7) = " + findMax(3, 7));
    log("Завдання 1: findMax(-5, -2) = " + findMax(-5, -2));

    function runTask1() {
        var a = readNumber("Завдання 1. Введіть перше число a:", "3");
        if (a === null) return;

        var b = readNumber("Введіть друге число b:", "7");
        if (b === null) return;

        var max = findMax(a, b);
        var text =
            "findMax(" + formatNumber(a) + ", " + formatNumber(b) + ") = " + formatNumber(max) +
            "\n\nПояснення: функція порівнює два числа та повертає більше з них.";

        writeOutput(out[1], text);
        log("Завдання 1: findMax(" + a + ", " + b + ") = " + max);
    }

    // ------------------------------------------------------------
    // Завдання 2. Функціональний вираз subtract(a, b)
    // ------------------------------------------------------------
    var subtract = function (a, b) {
        return a - b;
    };

    log("Завдання 2: subtract(10, 4) = " + subtract(10, 4));
    log("Завдання 2: subtract(2.5, 0.5) = " + subtract(2.5, 0.5));

    function runTask2() {
        var a = readNumber("Завдання 2. Введіть зменшуване a:", "10");
        if (a === null) return;

        var b = readNumber("Введіть від'ємник b:", "4");
        if (b === null) return;

        var result = subtract(a, b);
        var text =
            "subtract(" + formatNumber(a) + ", " + formatNumber(b) + ") = " + formatNumber(result) +
            "\n\nПояснення: function expression зберігається у змінній subtract; " +
            "викликати її до оголошення не можна (немає hoisting).";

        writeOutput(out[2], text);
        log("Завдання 2: subtract(" + a + ", " + b + ") = " + result);
    }

    // ------------------------------------------------------------
    // Завдання 3. Стрілкова функція sqrt(n)
    // ------------------------------------------------------------
    var sqrt = (n) => Math.sqrt(n);

    log("Завдання 3: sqrt(49) = " + sqrt(49));
    log("Завдання 3: sqrt(2) = " + sqrt(2));

    function runTask3() {
        var n = readNumber("Завдання 3. Введіть число n (n ≥ 0):", "49");
        if (n === null) return;

        if (n < 0) {
            alert("Помилка: не можна обчислити квадратний корінь з від'ємного числа.");
            return;
        }

        var result = sqrt(n);
        var text =
            "sqrt(" + formatNumber(n) + ") = " + formatNumber(result) +
            "\n\nПояснення: стрілкова функція (n) => Math.sqrt(n) має компактний синтаксис " +
            "і не створює власного контексту this.";

        writeOutput(out[3], text);
        log("Завдання 3: sqrt(" + n + ") = " + result);
    }

    // ------------------------------------------------------------
    // Завдання 4. Рекурсивна функція geometricProgression(n, a, r)
    // Сума перших n членів: a + a·r + a·r² + ... + a·r^(n-1)
    // ------------------------------------------------------------
    function geometricProgression(n, a, r) {
        if (n <= 0) return 0;          // базовий випадок: немає членів
        if (n === 1) return a;         // базовий випадок: лише перший член

        // Сума n членів = перший член + r * (сума решти n-1 членів).
        return a + r * geometricProgression(n - 1, a, r);
    }

    function geometricSumFormula(n, a, r) {
        if (r === 1) return a * n;
        return a * (1 - Math.pow(r, n)) / (1 - r);
    }

    log("Завдання 4: geometricProgression(4, 2, 3) = " + geometricProgression(4, 2, 3));

    function runTask4() {
        var nRaw = prompt("Завдання 4. Введіть кількість членів n (додатне ціле число):", "4");
        if (nRaw === null) return;

        var n = Number(nRaw.trim());
        if (!Number.isInteger(n) || n <= 0) {
            alert("Помилка: n має бути додатним цілим числом.");
            return;
        }

        if (n > 100) {
            alert("Занадто багато членів: максимум 100.");
            return;
        }

        var a = readNumber("Введіть перший член a:", "2");
        if (a === null) return;

        var r = readNumber("Введіть співвідношення r:", "3");
        if (r === null) return;

        var terms = [];
        for (var i = 0; i < n; i++) {
            terms.push(a * Math.pow(r, i));
        }

        var sum = geometricProgression(n, a, r);
        var formula = geometricSumFormula(n, a, r);
        var text =
            "Ряд: " + terms.map(formatNumber).join(" + ") +
            "\n\nСума (рекурсія): " + formatNumber(sum) +
            "\nСума (формула): " + formatNumber(formula) +
            "\n\nПояснення: geometricProgression(n, a, r) = a + r · geometricProgression(n - 1, a, r), " +
            "базові випадки n = 0 та n = 1.";

        writeOutput(out[4], text);
        log("Завдання 4: n = " + n + ", a = " + a + ", r = " + r);
        log("Завдання 4: сума = " + sum + " (формула: " + formula + ")");
    }

    // ------------------------------------------------------------
    // Завдання 5. Замикання createDivider(divisor)
    // ------------------------------------------------------------
    function createDivider(divisor) {
        return function (number) {
            return number / divisor;
        };
    }

    var divideBy2 = createDivider(2);
    var divideBy4 = createDivider(4);
    log("Завдання 5: createDivider(2)(10) = " + divideBy2(10));
    log("Завдання 5: createDivider(4)(10) = " + divideBy4(10));

    function runTask5() {
        var divisor = readNumber("Завдання 5. Введіть дільник divisor:", "2");
        if (divisor === null) return;

        if (divisor === 0) {
            alert("Помилка: дільник не може бути нулем.");
            return;
        }

        var number = readNumber("Введіть число, яке потрібно поділити:", "10");
        if (number === null) return;

        var divider = createDivider(divisor);
        var result = divider(number);
        var text =
            "var divider = createDivider(" + formatNumber(divisor) + ");\n" +
            "divider(" + formatNumber(number) + ") = " + formatNumber(result) +
            "\n\nПояснення: повернена функція зберігає divisor у замиканні, " +
            "тому кожен виклик createDivider() має власне незалежне значення.";

        writeOutput(out[5], text);
        log("Завдання 5: createDivider(" + divisor + ")(" + number + ") = " + result);
    }

    // ------------------------------------------------------------
    // Завдання 6*. processSet(set, callback) — приклад використання
    // ------------------------------------------------------------
    function processSet(set, callback) {
        set.forEach(function (element) {
            callback(element);
        });
    }

    function runTask6() {
        var numbers = new Set([1, 2, 3, 4, 5]);
        var doubled = [];

        processSet(numbers, function (element) {
            var value = element * 2;
            doubled.push(value);
            log("  елемент " + element + " → " + value);
        });

        var text =
            "Приклад використання processSet():\n\n" +
            "var numbers = new Set([1, 2, 3, 4, 5]);\n" +
            "var doubled = [];\n" +
            "processSet(numbers, function (element) {\n" +
            "    doubled.push(element * 2);\n" +
            "});\n\n" +
            "Вхідна множина: {" + Array.from(numbers).join(", ") + "}\n" +
            "Результат (подвоєні значення): [" + doubled.join(", ") + "]\n\n" +
            "Пояснення: processSet приймає Set і колбек та застосовує колбек до кожного " +
            "елемента через set.forEach().";

        writeOutput(out[6], text);
        log("Завдання 6: processSet — оброблено " + numbers.size + " елементів");
    }

    // ------------------------------------------------------------
    // Демонстраційні результати на сторінці + підключення кнопок
    // ------------------------------------------------------------
    writeOutput(out[1],
        "findMax(3, 7) = " + findMax(3, 7) +
        "\nfindMax(-5, -2) = " + findMax(-5, -2));
    writeOutput(out[2],
        "subtract(10, 4) = " + subtract(10, 4) +
        "\nsubtract(2.5, 0.5) = " + subtract(2.5, 0.5));
    writeOutput(out[3],
        "sqrt(49) = " + formatNumber(sqrt(49)) +
        "\nsqrt(2) = " + formatNumber(sqrt(2)));
    writeOutput(out[4],
        "geometricProgression(4, 2, 3) = " + geometricProgression(4, 2, 3) +
        "\n(2 + 6 + 18 + 54 = 80)");
    writeOutput(out[5],
        "createDivider(2)(10) = " + divideBy2(10) +
        "\ncreateDivider(4)(10) = " + divideBy4(10));
    writeOutput(out[6],
        "processSet(new Set([1, 2, 3, 4, 5]), callback) — натисніть кнопку для детального прикладу.");

    document.getElementById("btn1").addEventListener("click", runTask1);
    document.getElementById("btn2").addEventListener("click", runTask2);
    document.getElementById("btn3").addEventListener("click", runTask3);
    document.getElementById("btn4").addEventListener("click", runTask4);
    document.getElementById("btn5").addEventListener("click", runTask5);
    document.getElementById("btn6").addEventListener("click", runTask6);

    // Експорт для перевірки з консолі браузера.
    window.lab11 = {
        findMax: findMax,
        subtract: subtract,
        sqrt: sqrt,
        geometricProgression: geometricProgression,
        geometricSumFormula: geometricSumFormula,
        createDivider: createDivider,
        processSet: processSet,
        task1: runTask1,
        task2: runTask2,
        task3: runTask3,
        task4: runTask4,
        task5: runTask5,
        task6: runTask6
    };
})();
