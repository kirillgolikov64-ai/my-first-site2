/* let year = 2025 */


/* if это если */
/* if (year > 2020) {
    console.log(`Today is ${year} yearr!`)
}
 */


let x = 20
let y = 20

/* else иначе (будет выполнено если ни одно из if не подходит по условию)
в else никакие условия уже не пишутся */

if (x != y) {
    console.log('Числа не равны')
} else {
    console.log('Числа равны')
}



/* 
let answer = prompt('Сколько вам лет?')

if (answer < 14) {
    console.log('Вам меньше 14 лет')
} else {
    console.log('Вам 14 лет или больше')
}
 */


let number = 7
let number1 = 8

if (number < number1) {
    console.log('Второе число больше первого')
} else {
    console.log('Первое число больше второго')
}


// Множественное условие проверки, программа сообщает студенту оценку в соответствии с набранными баллами

// else if это отдельная дополнительная проверка для обычного if

/* let score = prompt('Сколько баллов вы получили?')

if (score >=90 ) {
    console.log('Отлично')
} else if (score >= 70 ) {
    console.log('Хорошо')
} else if (score >= 50 ) {
    console.log('Нормально')
} else {
    console.log('Не очень')
} */




//Написать программу, которая запрашивает у пользователя его роль (например, "администратор", "модератор", "пользователь") и спрашивает подтверждение (используя confirm) о том, действительно ли он хочет войти

/* 
let role = prompt('Какая у вас роль? Администратор, Модератор, Пользователь')

if (role === 'Администратор' ) {
    alert('Вы вошли как Администратор')
} else if (role === 'Модератор') {
    alert('Вы волшли как Модератор')
} else if (role === 'Пользователь') {
    alert('Вы волшли как Пользователь')
} else {
    alert('Доступ запрещён')
} */



/* let score = parseInt(prompt('Сколько лет вашему ребёнку?'));

if (score >= 17) {
    alert('11 класс')
} else if (score >= 16) {
    alert('10 класс')
} else if (score >= 15) {
    alert('9 класс')
} else if (score >= 14) {
    alert('8 класс')
} else if (score >= 13) {
    alert('7 класс')
} else if (score >= 12) {
    alert('6 класс')
} else if (score >= 11) {
    alert('5 класс')
} else if (score >= 10) {
    alert('4 класс')
} else if (score >= 9) {
    alert('3 класс')
} else if (score >= 8) {
    alert('2 класс')
} else if (score >= 7) {
    alert('1 класс')
} else {
    alert('Ребёнок ещё слишком мал для школы')
} */
















/* et month = Number(prompt('Введите номер месяца, что бы узнать какое сейчас время года'))

if (month === 12 || month === 1 || month === 2) {
    console.log('Сейчас зима')
} else if (month === 3 || month === 4 || month === 5) {
    console.log('Сейчас весна')
} else if (month === 6 || month === 7 || month === 8) {
    console.log('Сейчас лето')
} else if (month === 9 || month === 10 || month === 11) {
    console.log('Сейчас осень')
} else {
    console.log('Вы ввели что-то не то') */





/* Напишите программу, которая запрашивает у пользователя его возраст и статус (например, "студент", "пенсионер", "обычный"). Используйте следующие условия для расчета скидки:
- Если возраст меньше 18 лет или статус "студент", предоставьте скидку 15%.
- Если возраст больше 65 лет или статус "пенсионер", предоставьте скидку 20%.
- В противном случае предоставьте скидку 5%.

Выведите сообщение с размером предоставленной скидки. */


/* || - ИЛИ
    && - И */

/* let year = Number(prompt('Укажите свой возраст'))
let userStatus = prompt('Укажите всой статус "Студент, Пенсионер, Обычный человек')
let discount = 0

if (year <=18 || userStatus === Студент) {
    discount = 15
} else if (year > 65 || userStatus === Пенсионер ) {
    discount = 20
} else {
    discount = 5
}
alert('Ваша скидка составляет' + discount)  
 */






let age = 25
let driverLicense = true

if (age >= 18 && driverLicense)
    console.log('Вы можете управлять автомобилем.')
else
console.log('Вы не можете управлять автомобилем.')


// driverLicense это скоращение от driverLicense = true
if (driverLicense) {
    console.log('Права есть')
} else {
    console.log('Прав нет')
}















let login = "addmin"
let password = 12345678
if (login == "addmin" && password) 
    console.log('Вход выполнен успешно')
else
    console.log('Неправильный логин или пароль')











