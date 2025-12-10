"use strict";
// console.log(12345)
// console.log(123+"123")
// //number()
Object.defineProperty(exports, "__esModule", { value: true });
const isTemplateExpression = require("typescript");
const ts = require("typescript");
// //string
// //boolean = true/false
// console.log()
// //undefiend, null
// let username = "ilya"
// console.log(username)
// username = "new"
// console.log(username)
// const userAge = 30
// //string
// let email = "aliya.karabaeva.89@mail.ru"
// let password1 = "123456"
// const hasReferral = true
// console.log(email,password1,hasReferral)
// let num1: number = 20;
// let text: string = "hello, world!" 
// let isActive: boolean = true;
// //форматированные строки (template strings)
// // console.log(`Пользователь ${username} ${surname} вошел в систему`);
// // let age = 21;
// let age = 25
// if (age >=21){
//   console.log("Все разрешено");
// }
// else if (age >= 18){
//   console.log("Можно голосовать");
// }
// // вариант иначе
// else{
//   
// }
// console.log("По вашему возрасту ничего нет")
// // const password = "mypassword123";
// // if(password.length > 7 && (password.includes("123")|| password.includes("!!!"))){
// //   console.log("Надежный пароль")
// // }
// // else{
// //   console.log("Слишком легкий пароль")
// // }
// let experience = 21;
// let projects = 5;
// const efficienly = projects / experience
// if ( efficienly >= 4)
// console.log("Сотрудник эффективен")
// else if (efficienly >= 3){
//     console.log("Сотрудник не эффективен");
// }
// else{
//     console.log("Сотруднику необходимо пройти переквалификацию")
// }
// let num1: number=6;
// let num2: number=7;
// if (num1 >num2){
// console.log("Наибольшее число",num1);
// }
// else{
//     console.log("Наибольшее число",num2);
// }
// let num1: number=5;
// let num2: number=6;
// let num3: number=7;
// if (num1 >= num2 && num1>= num3) {
// console.log("Наибольшее число", num1);
// }
// else if (num2 >= num1 && num2 >= num3) {
//     console.log("Наибольшее число", num2);
// }
// else {
//     console.log("Наибольшее число", num3);
// }
function sayHello(lang = "ru") {
    if (lang === "en") {
        console.log("Hello, World!");
    }
    else if (lang === "ru") {
        console.log("Привет мир!");
    }
}
sayHello("en");
sayHello();
function getPizzaPrice(size) {
    if (size == "small") {
        return 500;
    }
    else if (size == "medium") {
        return 1000;
    }
    else {
        return 1500;
    }
}
function getExtraCheese(isCheese) {
    return isCheese ? 200 : 0;
}
function getDeliveryFee(deliveryType) {
    return deliveryType == "courier" ? 300 : 0;
}
function getOrderInfo(size, isCheese, deliveryType) {
    const sum = getPizzaPrice(size) + getExtraCheese(isCheese) + getDeliveryFee(deliveryType);
    console.log(`Сумма заказа: ${sum} тенге`);
}
getOrderInfo("medium", true, "courier");
getOrderInfo("small", false, "self");
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["CREATED"] = "created";
    OrderStatus["SENT"] = "sent";
    OrderStatus["ACCEPT"] = "accept";
    OrderStatus["COMPLETED"] = "completed";
})(OrderStatus || (OrderStatus = {}));
function getOrderMessage(status) {
    switch (status) {
        case OrderStatus.CREATED:
            return "Ваш заказ создан";
        case OrderStatus.ACCEPT:
            return "Ваш заказ отправлен";
        case OrderStatus.COMPLETED:
            return "Ваш заказ принят";
        default:
            return "Ваш заказ выполнен";
    }
}
const currentStatus = OrderStatus.CREATED;
console.log(getOrderMessage(currentStatus));
var ConnectionCost;
(function (ConnectionCost) {
    ConnectionCost["BEELINE"] = "beeline";
    ConnectionCost["TELE2"] = "tele2";
    ConnectionCost["KCELL"] = "kcell";
    ConnectionCost["ACTIVE"] = "active";
})(ConnectionCost || (ConnectionCost = {}));
function getConnectionCost(operator) {
    switch (operator) {
        case ConnectionCost.BEELINE:
            return 2000;
        case ConnectionCost.TELE2:
            return 2500;
        case ConnectionCost.KCELL:
            return 0;
        case ConnectionCost.ACTIVE:
            return 3000;
    }
}
const operator = ConnectionCost.KCELL;
console.log(getConnectionCost(operator));
const Elephant = 3000;
const Monkey = 10;
const Tiger = 160;
function getFeedPerYear(animalWeight) {
    return animalWeight / 100 * 4 * 365;
}
console.log(`Слон: ${getFeedPerYear(Elephant)} кг в год`);
console.log(`Обезьяна: ${getFeedPerYear(Monkey)} кг в год`);
console.log(`Тигр ${getFeedPerYear(Tiger)} кг в год`);
const user1 = {
    name: "Alice",
    age: 30,
    email: ""
};
// копирование объекта
const user2 = { ...user1 };
user2.email = "ilya@test.com";
console.log(user1, user2);
//
массив;
чисел;
const numbers = [1, 2, 3, 21, 321, 5, 43, 2, 334, 21, 321, 3, 21];
// перебор массива
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
const employers = [
    {
        name: "Ilya",
        date: new Date("2020-01-15"),
        vacationDays: 7,
        isFamily: true,
        packet: "in_city"
    },
    {
        name: "Alex",
        date: new Date("2024-01-15"),
        vacationDays: 14,
        isFamily: false,
        packet: "country"
    }
];
const getPacketName = (AnimationPlaybackEvent) => {
    switch (packet) {
        case "in_city":
            return "в городе";
        case "country":
            return "по стране";
        case "travel":
            return "за границу";
    }
};
const getInfoForEmployers = (employers) => {
    const familyText = employers.isFamily ? " с семьей" : "без семьи";
    return `Сотрудник ${employers.name} берет отпуск ${familyText}
    на ${employers.vacationDays} дней, пакет: ${getPacketName(employers.packet)} с
    ${employers.data}`;
};
for (let i = 0; i < employers.length; i++) {
    const getInfoForEmployers = getInfoForEmployers(employers[i]);
    console.log(info);
}
// добавление элемента в конце массива и начало массива
numbers.push(5);
numbers.unshift(77777);
//удаление элемента из конца массива и начала массива
numbers.pop();
numbers.shift();
//попытка получения элемента из массива
const element = numbers.find((item) => item == 21);
console.log(element);
// получение всех элементов, удовлетворяющих условию
const elements = numbers.filter((item) => item == 21);
console.log(elements);
// изменение каждого элемента массива и формирование нового массива
const elements1 = numbers.map((item) => item / 3);
console.log(element1);
const EmployersWithBonus = employers.map(item => {
    if (item.age > 20) {
        return {
            ...item,
            salary: item.salary * 1.1
        };
    }
    // В любом случае возвращаем item (иначе придет как undefined)
    return item;
});
console.log(EmployersWithBonus);
//# sourceMappingURL=script.js.map