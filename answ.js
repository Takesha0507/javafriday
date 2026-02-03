let count = 10; 
let message = "Привет";  
let isready = true; 

console.log(count, typeof count);
console.log(message, typeof message);
console.log(isready, typeof isready);


//2
let x = 10;
let y = 5;

console.log("Сумма:", x + y); 
console.log("Разность:", x - y);  
console.log("Произведение:", x * y);
console.log("Частное:", x / y);


//3
let age = 20;

if (age < 18) {
    console.log("Доступ запрещён");
} else {
    console.log("Доступ разрешён");
}


//4



//5
let dayNumber = 3;

switch (dayNumber) {
    case 1: console.log("Понедельник"); break;
    case 2: console.log("Вторник"); break;
    case 3: console.log("Среда"); break;
    case 4: console.log("Четверг"); break;
    case 5: console.log("Пятница"); break;
    case 6: console.log("Суббота"); break;
    case 7: console.log("Воскресенье"); break;
    default: console.log("Неверный номер дня");
}


//6
for (let i = 1; i <= 10; i +=2) {
    console.log(i);
}


//7
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log("Сумма чисел от 1 до 100:", sum);

let a = 5
let b = "5"
 

//
for (let i = 0;i<=10; i++){
    if (i %2 == 0){
    console.log("четное")
    }else if (i == 0) {
        console.log
    }
    else 
}
    



//9
let countBack = 10;
while (countBack >= 1) {
    console.log(countBack);
    countBack--;
}


//10
let password = admin;
do {
    password = prompt("Введите пароль");
    console.log("Введите пароль");
} while (password !== "admin");