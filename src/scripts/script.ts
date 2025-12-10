
// console.log(12345)
// console.log(123+"123")
// //number()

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


function sayHello(lang: string = "ru") {
    if (lang === "en") {
        console.log("Hello, World!");
    }
    else if (lang === "ru") {
        console.log("Привет мир!");
    }
}
sayHello("en");
sayHello();

function getPizzaPrice(size: string) {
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



function getExtraCheese(isCheese: boolean) {
    return isCheese ? 200 : 0;
}

function getDeliveryFee(deliveryType: String) {
    return deliveryType == "courier" ? 300 : 0;
}

function getOrderInfo(size: string, isCheese: boolean, deliveryType: String) {
    const sum = getPizzaPrice(size) + getExtraCheese(isCheese) + getDeliveryFee(deliveryType)
    console.log(`Сумма заказа: ${sum} тенге`);
}
getOrderInfo("medium", true, "courier");
getOrderInfo("small", false, "self");

enum OrderStatus {
    CREATED = "created",
    SENT = "sent",
    ACCEPT = "accept",
    COMPLETED = "completed"
}
function getOrderMessage(status: OrderStatus) {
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
const currentStatus: OrderStatus = OrderStatus.CREATED;
console.log(getOrderMessage(currentStatus))

enum ConnectionCost {
    BEELINE = "beeline",
    TELE2 = "tele2",
    KCELL = "kcell",
    ACTIVE = "active"
}
function getConnectionCost(operator: ConnectionCost) {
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
const operator: ConnectionCost = ConnectionCost.KCELL;
console.log(getConnectionCost(operator));


const Elephant = 3000;
const Monkey = 10;
const Tiger = 160;

function getFeedPerYear(animalWeight: number) {
    return animalWeight / 100 * 4 * 365;
}
console.log(`Слон: ${getFeedPerYear(Elephant)} кг в год`);
console.log(`Обезьяна: ${getFeedPerYear(Monkey)} кг в год`);
console.log(`Тигр ${getFeedPerYear(Tiger)} кг в год`);

type TUser = {
    name: string
    age: number
    email: string
    cart?: string
}

const user1: TUser = {
    name: "Alice",
    age: 30,
    email: ""
}
// копирование объекта
const user2 = { ...user1 }

user2.email = "ilya@test.com"

console.log(user1, user2)

// //
//  массив чисел
// // перебор массива
// for (let i = 0; i < numbers.length; i++) {
    //     console.log(numbers[i])
    // }
    
    // type TPacket = "in_city" | "country" | "travel"
    // type TVacationDays = 7 | 14
    
    // type TEmployer = {
        //     name: string
        //     date: Date,
        //     vacationDays: 7 | 14,
        //     isFamily: boolean,
        //     packet: TPacket,
        // }
        // const employers: TEmployer[] = [
            //     {
                //         name: "Ilya",
                //         date: new Date("2020-01-15"),
                //         vacationDays: 7,
                //         isFamily: true,
                //         packet: "in_city"
                //     },
                //     {
                    //         name: "Alex",
                    //         date: new Date("2024-01-15"),
                    //         vacationDays: 14,
                    //         isFamily: false,
                    //         packet: "country"
                    //     }
                    // ];
                    
                    // const getPacketName = (AnimationPlaybackEvent: TPacket) => {
                        //     switch (packet) {
                            //         case "in_city":
                            //             return "в городе";
                            //         case "country":
                            //             return "по стране";
                            //         case "travel":
                            //             return "за границу";
                            //     }
                            // }
// const getInfoForEmployers = (employers: TEmployer) => {
//     const familyText = employers.isFamily ? " с семьей" : "без семьи";

//     return `Сотрудник ${employers.name} берет отпуск ${familyText}
//     на ${employers.vacationDays} дней, пакет: ${getPacketName(employers.packet)} с
//     ${employers.data}`;
// }
// for (let i = 0; i < employers.length; i++) {
    //     const getInfoForEmployers = getInfoForEmployers(employers[i] as TEmployer);
    //     console.log(info);
    // }
    // const numbers = [1, 2, 3, 21, 321, 5, 43, 2, 334, 21, 321, 3, 21]
    
    // добавление элемента в конце массива и начало массива


// сортировка элементов
const numbers = [1, 2, 4, 323, 2, 213, 21]
numbers.sort((a, b) => a-b)

console.log(numbers)

// переработка массива (нельзя менять элементы, только обращаться к ним)
numbers.forEach((num) => {
    if(num > 100) {
        console.log(num)
    }
})

// reduce - сверткамассива в одно значение
const sum = numbers.reduce((acc, num) => acc + num, 0)
console.log('Sum:', sum);
 
// проверка на наличие элементав массиве (вернет true  или false)
const num = numbers.includes(2)

// проверяет есть в массиве элемент с подходящим условием 
const isNumMore300 = numbers.some((n) => n > 300)

// проверяет является ли каждый элемент массива подхлдящим по условию 
const areAllNumMore0 = numbers.every((n) => n > 0)



