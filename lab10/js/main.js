// Лабораторна робота №10
// Робота з циклами в JavaScript (варіант 2)
// Виконані завдання: матриця 1/0, геометричний ряд і сума, калькулятор у while(true).

(function () {
    "use strict";

    var out1 = document.getElementById("out1");
    var out2 = document.getElementById("out2");
    var out3 = document.getElementById("out3");

    // ------------------------------------------------------------
    // Спільні допоміжні функції
    // ------------------------------------------------------------
    function writeOutput(element, text) {
        if (!element) return;
        element.textContent = text;
        element.classList.add("has-result");
    }

    function log(message) {
        console.log(message);
    }

    function formatNumber(value) {
        if (!Number.isFinite(value)) return String(value);
        // Залишаємо до 6 знаків після коми та прибираємо зайві нулі.
        return String(Number(value.toFixed(6)));
    }

    // ------------------------------------------------------------
    // Завдання 1. Матриця з 1 та 0 розміром n×n (шаховий порядок)
    // ------------------------------------------------------------
    function buildMatrix(n) {
        var rows = [];
        // Вкладені цикли for: зовнішній — рядки, внутрішній — стовпці.
        for (var i = 0; i < n; i++) {
            var row = [];
            for (var j = 0; j < n; j++) {
                // Якщо сума індексів парна — 1, інакше 0.
                row.push((i + j) % 2 === 0 ? 1 : 0);
            }
            rows.push(row.join(" "));
        }
        return rows.join("\n");
    }

    function runTask1() {
        var raw = prompt("Завдання 1. Введіть розмір матриці n (додатне ціле число):", "5");

        if (raw === null) {
            writeOutput(out1, "Скасовано.");
            log("Завдання 1: скасовано");
            return;
        }

        var n = Number(raw.trim());

        if (!Number.isInteger(n) || n <= 0) {
            alert("Помилка: n має бути додатним цілим числом.");
            return;
        }

        if (n > 60) {
            alert("Занадто великий розмір: максимум 60.");
            return;
        }

        var matrix = buildMatrix(n);
        var text = "Матриця " + n + "×" + n + ":\n\n" + matrix;

        writeOutput(out1, text);
        log("Завдання 1 — матриця " + n + "×" + n + ":");
        log(matrix);
    }

    // ------------------------------------------------------------
    // Завдання 2. Геометричний ряд a + a·r + a·r² + ... + a·r^(n-1)
    // та його сума
    // ------------------------------------------------------------
    function geometricSeries(a, r, n) {
        var terms = [];
        var term = a;

        for (var i = 0; i < n; i++) {
            terms.push(term);
            term *= r;
        }

        return terms;
    }

    function sumArray(values) {
        var sum = 0;
        for (var i = 0; i < values.length; i++) {
            sum += values[i];
        }
        return sum;
    }

    function runTask2() {
        var rawA = prompt("Завдання 2. Введіть перший елемент ряду a:", "1");
        if (rawA === null) {
            writeOutput(out2, "Скасовано.");
            return;
        }

        var rawR = prompt("Введіть співвідношення r:", "2");
        if (rawR === null) {
            writeOutput(out2, "Скасовано.");
            return;
        }

        var rawN = prompt("Введіть кількість членів ряду n (додатне ціле число):", "5");
        if (rawN === null) {
            writeOutput(out2, "Скасовано.");
            return;
        }

        var a = Number(rawA.trim());
        var r = Number(rawR.trim());
        var n = Number(rawN.trim());

        if (!Number.isFinite(a) || !Number.isFinite(r)) {
            alert("Помилка: a і r мають бути числами.");
            return;
        }

        if (!Number.isInteger(n) || n <= 0) {
            alert("Помилка: n має бути додатним цілим числом.");
            return;
        }

        if (n > 100) {
            alert("Занадто багато членів: максимум 100.");
            return;
        }

        var terms = geometricSeries(a, r, n);
        var sum = sumArray(terms);
        // Перевірка суми за формулою геометричної прогресії.
        var formulaSum = r === 1 ? a * n : a * (1 - Math.pow(r, n)) / (1 - r);

        var seriesText = terms.map(formatNumber).join(" + ");
        var text =
            "Ряд:\n" + seriesText +
            "\n\nСума (обчислена циклом): " + formatNumber(sum) +
            "\nСума (за формулою): " + formatNumber(formulaSum);

        writeOutput(out2, text);

        log("Завдання 2 — геометричний ряд");
        log("a = " + a + ", r = " + r + ", n = " + n);
        log("Члени ряду: " + seriesText);
        log("Сума (цикл): " + sum);
        log("Сума (формула): " + formulaSum);
    }

    // ------------------------------------------------------------
    // Завдання 3. Калькулятор: switch + нескінченний цикл while(true)
    // ------------------------------------------------------------
    var OPERATIONS = ["+", "-", "*", "/", "%"];

    function runTask3() {
        var lines = [];

        function add(text) {
            lines.push(text);
            log(text);
            writeOutput(out3, lines.join("\n"));
        }

        add('Завдання 3 — калькулятор. Введіть "end" для виходу.');

        while (true) {
            var rawOp = prompt('Введіть операцію (+, -, *, /, %) або "end" для виходу:');

            if (rawOp === null) {
                add("Скасовано користувачем.");
                break;
            }

            var op = rawOp.trim().toLowerCase();

            if (op === "end") {
                add("Роботу калькулятора завершено.");
                break;
            }

            if (OPERATIONS.indexOf(op) === -1) {
                alert("Невідома операція. Дозволено: +, -, *, /, %");
                continue;
            }

            var rawA = prompt("Введіть перше число:");
            if (rawA === null) {
                add("Скасовано користувачем.");
                break;
            }

            var rawB = prompt("Введіть друге число:");
            if (rawB === null) {
                add("Скасовано користувачем.");
                break;
            }

            var a = Number(rawA.trim());
            var b = Number(rawB.trim());

            if (!Number.isFinite(a) || !Number.isFinite(b)) {
                alert("Помилка: потрібно ввести числа.");
                continue;
            }

            var result;
            var error = null;

            switch (op) {
                case "+":
                    result = a + b;
                    break;
                case "-":
                    result = a - b;
                    break;
                case "*":
                    result = a * b;
                    break;
                case "/":
                    if (b === 0) {
                        error = "Помилка: ділення на нуль неможливе.";
                    } else {
                        result = a / b;
                    }
                    break;
                case "%":
                    if (b === 0) {
                        error = "Помилка: ділення на нуль (залишок) неможливе.";
                    } else {
                        result = a % b;
                    }
                    break;
                default:
                    continue;
            }

            if (error) {
                add(error);
                continue;
            }

            add(formatNumber(a) + " " + op + " " + formatNumber(b) + " = " + formatNumber(result));
        }
    }

    // ------------------------------------------------------------
    // Підключення кнопок та експорт функцій для консолі
    // ------------------------------------------------------------
    document.getElementById("btn1").addEventListener("click", runTask1);
    document.getElementById("btn2").addEventListener("click", runTask2);
    document.getElementById("btn3").addEventListener("click", runTask3);

    // Дозволяє виконувати завдання з консолі: lab10.task1() тощо.
    window.lab10 = {
        task1: runTask1,
        task2: runTask2,
        task3: runTask3,
        buildMatrix: buildMatrix,
        geometricSeries: geometricSeries
    };
})();
