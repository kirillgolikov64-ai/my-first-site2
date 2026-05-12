let kats = 5
let dogs = 10
let animals = kats + dogs

console.log(animals);
console.log('Если двух животных забрали то итого животных будет', animals - 2, 'шт')



// Переменная это как коробочка с именем которая хранит в себе данные
let number = 9              // Числа
let textTest = 'September'  // Текста
let isTest = true           // true или false (правда или ложь) булевые переменные


let x = 10
let y = 5
let mathResult = 20 + 7


// Математические операции
// +    Если одна переменная строкова а вторая числовая то при сложении будет строка
// -    Если вычитание то всё превращается в число даже если строка там есть
// /    Деление
// *    Умножение
// **   Возведение в квадрат c = 4 ** 2 (4 в квадрате)


console.log(x)
console.log(y)
console.log(mathResult)


// Math.min выведет минимально число (можно выводить математические значения: синус, косинус и т.д)
console.log(Math.min(6, 5, 2, 8, 9))




// Ошибки которое могут появляться
let job = null; // Выведет null – означает что переменная пустая (обычно для объектов используется)
let city; // Выведет Undefined – когда в переменную не было ничего назначено
// Ещё бывает NaN - не число, JS не понимает что за тип данных и что вообще написано


// Проверка типа переменной
console.log(typeof x); // Выведет – number
console.log(typeof textTest); // Выведет – string



// Конкатенация (объединение переменных через “плюс”)
/* let userName = prompt('Введите ваше имя: ')
alert('Привет, ' + userName + '!') */












// Программа которая принимает от пользователя 2 числа, складывает их и выводит результат в консоль
/* let number = prompt('Введите первое число: ')
let number2 =  prompt('Введите второе число: ')
let result = number + number2
console.log(result) */

















// Интерполяция – вывод значенией строковой пременной прямов текст с помощью обратных кавычек
// Варианты кавычек, одинарные, двойные, обратные
// ''  ""  ``
let userName = 'Ваня'
console.log(`Hello ${userName}, how are you? ${userName}, are you ${x} years old?`)











// Перечисление когда через запятую , объединяем числовые переменные со строками
let userName1 = 'Grisha'
let balance1 = 10000
console.log('На балансе у', userName1, ':', balance1, 'рублей')







const age = 7
const userName2 = 'Ученик'

console.log(`Привет ${userName2}! Тебе ${age} лет`)














let number1 = Number(prompt("Введите первое число"))
let number2 = Number(prompt("Введите второе число"))
let number3 = Number(prompt("Введите третье число"))

let result = number1 * number2 * number3
alert('Сумма числе равна: ' + result)










/* - - - - -- - -- - - - -- - Д/з - - -- - - - - - -- - - -- - - - -- - - */

let firstName = 'Иван '
let lastName = 'Иванов'
let fullName = firstName + lastName

console.log(fullName)














