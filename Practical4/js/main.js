// Практична робота №4
// Робота з об'єктами в JavaScript. Прототипне наслідування
// Варіант 2 — "Онлайн-магазин"

(function () {
    "use strict";

    var output = document.getElementById("output");
    var lines = [];

    function print(message) {
        var text = String(message);
        lines.push(text);
        console.log(text);
        if (output) {
            output.textContent = lines.join("\n");
        }
    }

    function section(title) {
        print("");
        print("=== " + title + " ===");
    }

    function formatPrice(value) {
        return Number(value).toFixed(2) + " грн";
    }

    // ------------------------------------------------------------
    // Базовий конструктор (спільна частина для прототипного наслідування)
    // ------------------------------------------------------------
    function StoreEntity(name) {
        this.name = name;
    }

    // Спільний метод у прототипі — наслідується всіма сутностями магазину.
    StoreEntity.prototype.getLabel = function () {
        return this.name;
    };

    StoreEntity.prototype.describe = function () {
        return "Сутність: " + this.getLabel();
    };

    // ------------------------------------------------------------
    // 1. Product — товар: назва, ціна, категорія
    // ------------------------------------------------------------
    function Product(name, price, category) {
        // Виклик "батьківського" конструктора для ініціалізації name.
        StoreEntity.call(this, name);
        this.price = Number(price);
        this.category = category;
    }

    // Прототипне наслідування: Product.prototype -> StoreEntity.prototype
    Product.prototype = Object.create(StoreEntity.prototype);
    Product.prototype.constructor = Product;

    Product.prototype.getInfo = function () {
        return "Товар: " + this.name +
            " | категорія: " + this.category +
            " | ціна: " + formatPrice(this.price);
    };

    // ------------------------------------------------------------
    // 2. Order — замовлення: список товарів, загальна сума
    // ------------------------------------------------------------
    function Order(id) {
        StoreEntity.call(this, "Замовлення #" + id);
        this.id = id;
        this.products = [];
        this.total = 0;
    }

    // Прототипне наслідування від StoreEntity.
    Order.prototype = Object.create(StoreEntity.prototype);
    Order.prototype.constructor = Order;

    Order.prototype.addProduct = function (product) {
        if (!(product instanceof Product)) {
            throw new Error("До замовлення можна додати лише об'єкт Product.");
        }
        this.products.push(product);
        this.total += product.price;
        return this; // дозволяє ланцюжок викликів
    };

    Order.prototype.getInfo = function () {
        var names = this.products.map(function (product) {
            return product.name;
        });
        return this.name +
            " | товарів: " + this.products.length +
            " | сума: " + formatPrice(this.total) +
            " | склад: " + (names.length ? names.join(", ") : "(порожньо)");
    };

    // ------------------------------------------------------------
    // 3. Customer — клієнт: ім'я, список замовлень
    // ------------------------------------------------------------
    function Customer(name) {
        StoreEntity.call(this, name);
        this.orders = [];
    }

    // Прототипне наслідування від StoreEntity.
    Customer.prototype = Object.create(StoreEntity.prototype);
    Customer.prototype.constructor = Customer;

    Customer.prototype.addOrder = function (order) {
        if (!(order instanceof Order)) {
            throw new Error("Клієнту можна додати лише об'єкт Order.");
        }
        this.orders.push(order);
        return this;
    };

    Customer.prototype.viewOrders = function () {
        if (this.orders.length === 0) {
            return "Клієнт " + this.name + " поки не має замовлень.";
        }

        var result = "Замовлення клієнта " + this.name + ":";
        for (var i = 0; i < this.orders.length; i++) {
            result += "\n  " + (i + 1) + ". " + this.orders[i].getInfo();
        }
        return result;
    };

    Customer.prototype.getInfo = function () {
        return "Клієнт: " + this.name + " | кількість замовлень: " + this.orders.length;
    };

    // ------------------------------------------------------------
    // Демонстрація (тестові об'єкти)
    // ------------------------------------------------------------
    function runDemo() {
        lines = [];
        if (output) output.textContent = "";

        print("Практична робота №4 — Онлайн-магазин (варіант 2)");
        print("Демонстрація роботи об'єктної моделі та прототипного наслідування.");

        section("1. Створення тестових товарів (Product)");
        var laptop = new Product("Ноутбук Lenovo IdeaPad", 25999, "Електроніка");
        var mouse = new Product("Миша Logitech M185", 799, "Аксесуари");
        var headphones = new Product("Навушники Sony WH-CH520", 2499, "Аудіо");
        var book = new Product("Книга \"Чистий код\"", 650, "Книги");
        var charger = new Product("Зарядний пристрій USB-C 65W", 1290, "Аксесуари");

        var products = [laptop, mouse, headphones, book, charger];
        for (var i = 0; i < products.length; i++) {
            print(products[i].getInfo());
        }

        section("2. Створення замовлень (Order) і додавання товарів");
        var order1 = new Order(1001);
        order1.addProduct(laptop);
        order1.addProduct(mouse);
        order1.addProduct(charger);
        print("Створено " + order1.name);
        print(order1.getInfo());

        var order2 = new Order(1002);
        order2.addProduct(headphones).addProduct(book); // ланцюжок викликів
        print("");
        print("Створено " + order2.name);
        print(order2.getInfo());

        section("3. Створення клієнта (Customer) і додавання замовлень");
        var customer = new Customer("Данило Кошовський");
        print(customer.getInfo());
        customer.addOrder(order1);
        customer.addOrder(order2);
        print("Після додавання замовлень: " + customer.getInfo());

        section("4. Перегляд замовлень клієнта (viewOrders)");
        print(customer.viewOrders());

        section("5. Перевірка прототипного наслідування");
        print("laptop instanceof Product: " + (laptop instanceof Product));
        print("laptop instanceof StoreEntity: " + (laptop instanceof StoreEntity));
        print("order1 instanceof Order: " + (order1 instanceof Order));
        print("order1 instanceof StoreEntity: " + (order1 instanceof StoreEntity));
        print("customer instanceof Customer: " + (customer instanceof Customer));
        print("customer instanceof StoreEntity: " + (customer instanceof StoreEntity));
        print("");
        print("Спільний метод describe() з прототипу StoreEntity:");
        print("  laptop.describe()   -> " + laptop.describe());
        print("  order1.describe()   -> " + order1.describe());
        print("  customer.describe() -> " + customer.describe());
        print("");
        print("Метод getInfo() визначений у прототипах кожного конструктора:");
        print("  Product.prototype.hasOwnProperty('getInfo'): " + Product.prototype.hasOwnProperty("getInfo"));
        print("  Order.prototype.hasOwnProperty('getInfo'): " + Order.prototype.hasOwnProperty("getInfo"));
        print("  Customer.prototype.hasOwnProperty('getInfo'): " + Customer.prototype.hasOwnProperty("getInfo"));
        print("  StoreEntity.prototype.hasOwnProperty('describe'): " + StoreEntity.prototype.hasOwnProperty("describe"));

        section("Підсумок");
        var grandTotal = 0;
        for (var j = 0; j < customer.orders.length; j++) {
            grandTotal += customer.orders[j].total;
        }
        print("Клієнт: " + customer.name);
        print("Кількість замовлень: " + customer.orders.length);
        print("Загальна сума всіх замовлень: " + formatPrice(grandTotal));
        print("");
        print("Демонстрацію завершено. Об'єкти доступні у консолі як window.shopDemo.");

        // Експорт для перевірки в консолі браузера.
        window.shopDemo = {
            Product: Product,
            Order: Order,
            Customer: Customer,
            StoreEntity: StoreEntity,
            products: products,
            order1: order1,
            order2: order2,
            customer: customer,
            runDemo: runDemo
        };

        return window.shopDemo;
    }

    // Кнопка повторного запуску.
    var runButton = document.getElementById("runDemo");
    if (runButton) {
        runButton.addEventListener("click", runDemo);
    }

    // Автоматичний запуск при завантаженні сторінки.
    runDemo();
})();
