let task1 = 'Сделать дз по JS'
let task2 = 'Подключиться к уроку'
let task3 = 'Прочитать 100 страниц'

//Массив - как переменная, только хранит в себе множество значений
const tasks = ['Сделать дз по JS', 'Подключиться к уроку', 'Прочитать 100 страниц']
console.log(tasks)      // Выведет все значения массива в консоль
console.log(tasks[0])   // Выведет 'Сделать дз по JS' потому что отсчёт начиается с нуля
console.log(tasks[2])   // Прочитать 100 страниц


const myName = 'Геннадий'
console.log(myName[0])
console.log(myName[1])
console.log(myName[5])



const fruits = ['Apple', 'Banana']

// push - добавляет в конец новый элемент
fruits.push('Orange')
console.log(fruits) // Выведет ['Apple', 'Banana', 'Orange']


// pop - удаляет последний элемент в массиве
fruits.pop()
console.log(fruits) // выведет ['Apple', 'Banana']


// unshift - добавляет в начало массива новый элемент
fruits.unshift('Kiwi')
console.log(fruits) // выведет ['Kiwi', 'Apple', 'Banana']


// shift - удаляет первый элемент из массива
fruits.shift()
console.log(fruits) // выведет ['Apple', 'Banana']



// splice - многофункциональное удаление, замена, вставка

// start - с какого индекса начать
// deleteCount - сколько элементов удалить
// item2, item2, ... - что вставить вместо удалённых 

fruits.push('Orange', 'Kiwi')
console.log(fruits) //выведет ['Apple', 'Banana']

// Удалить элемент 
fruits.splice(1, 2) // начиная с индекса 1 удалили 2 элемента ('Banana', 'Orange')
console.log(fruits) // ['Apple', 'Kiwi']


// Заменить элемент
fruits.splice(1, 1, 'Grape') // с индекса 1 удалили 1 элемент и вставь туда 'Grape' (Виноград)
console.log(fruits) // ['Apple', 'Grape'] */


// Вставить новые элементы (ничего не удаляя)
fruits.splice(2, 0, 'Pear', 'Melon') // начиная с индекса 2, вставь "Pear" (груша) и "Melon" (дыня)
console.log(fruits) // выведет ['Apple', 'Grape', 'Pear', 'Melon']


const shoppingList = ['Молоко', 'Сыр', 'Хлеб']
shoppingList.splice(1, 0, 'Морковь')
shoppingList.pop()
console.log(shoppingList)
 



/* -------------------- ДЗ ------------------- */

const animals = ['Кошка', 'Собака', 'Попугай', 'Хомяк']
animals.splice(2, 1)
animals.splice(1, 1, 'Лошадь')
animals.splice(2, 0, 'Рыба')
console.log(animals)
console.log(`В массиве ${animals.length} элементов`) 









/* ========================= Перебор / вывод массивов */
// for - самый базовый вариант
/* const numbers = [1, 2, 3] */


// Цикл длится от 0 до кол-ва элементов в маассиве
// i < arr.length пока i не буде меньше чем кол-во элементов самого массива arr.length - кол-во элементов всего массива
 for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i])
} 



// for .. of более простой вариант
 for (const num of numbers) { // вместо mun можно писать i для схожего стиля с for
    console.log(num)
}


 numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

for (const num of numbers) {
    if (num % 2 === 0) {
        console.log(num)
    }
}


for (let i = 1; i <= 20; i++)
    if (i % 2 === 0) 
        console.log(i)
 



/* --------------------------- forEach ---------------------------------- */
let arr = [5, 6, 'Hello', 'Hi', true, 9]

arr.forEach(function (item, i, arr) {
    console.log(`Элемент &${i}: ${item} из массива - ${arr}`)
})




const cities = ['Mos', 'NN', 'Vladimir', 'Kazan', 'SPB']

// Самый простой способ, он сам всё напишет когда напишешь forEach полностью
cities.forEach(e => {
    console.log(e)
})


















/* Система управления списком товаров в магазине */
// Напишите программу, которая позволяет добавлять, удалять и выводить товары. С использованием alert, prompt, а также функций и цикла while. 
let products = []

// Добавить
function addProduct() {
    let product = prompt('Введите название товара')
    if (product) {
        products.push(product)
        alert('Товар добавлен')
    }
}

// Удалить
function removeProduct() {
    let product = prompt('Введите название товара для удаления')
    let index = products.indexOf(product)
    
    if (index !== -1) {
        products.splice(index, 1)
        alert('Товар удален')
    } else {
        alert('Товар не найден')
    }
}

// Показать
function showProducts() {
    alert('Товары: ' + products.join(', '))
}

// Цикл управления товарами
while (true) {
    let choice = prompt('1 - Добавить товар, 2 - Удалить товар, 3 - Показать товары, 4 - Выход')
    
    if (choice === '1') {
        addProduct()
    } else if (choice === '2') {
        removeProduct()
    } else if (choice === '3') {
        showProducts()
    } else if (choice === '4') {
        alert('До свидания!')
        break
    } else {
        alert('Ошибка! Введите 1, 2, 3 или 4')
    }
}