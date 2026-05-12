


/* 1. i это начало цикла,
 2. i это где закончиться цикл,
3. i это шаг  */

// ++ это ИНКРЕМЕНТ, сокращение от i = i + 1
// -- это ДЕКРЕМЕНТ, сокращение от i = i - i
/* for (let i = 0; i <=10; i++) {
    console.log(i)
} */

/* for (let i = 10; i >= 1; i--) {
    console.log(i)
} */

/* console.log('3 x 1 = ' + 3 * 1)
console.log('3 x 2 = ' + 3 * 2)
console.log('3 x 3 = ' + 3 * 3)
console.log('3 x 4 = ' + 3 * 4)
console.log('3 x 5 = ' + 3 * 5)
console.log('3 x 6 = ' + 3 * 6)
console.log('3 x 7 = ' + 3 * 7)
console.log('3 x 8 = ' + 3 * 8)
console.log('3 x 9 = ' + 3 * 9)
console.log('3 x 10 = ' + 3 * 10) */


/* let number = Number(prompt("Введите число"))

for (let i = 3; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`)
} */ 

/* % - остаток при делении */
/* for (let i = 1; i <= 20; i++)
    if (i % 2 === 0) 
        console.log(i) */
        
    
//Выведите в консоль все числа от 1 до 100, которые делятся на 3 или на 5, но не на оба одновременно.

/* let num1 = 3
let num2 = 5

for (let i = 1; i >= 100; i++) 
    if(i % 3 === 0 || i % 5 === 0) */
        
        
      //  В IT компании "Tech Innovators" каждый сотрудник получает бонус за каждый год работы. Вам нужно написать программу, которая выводит бонусы для сотрудников, проработавших от 1 до 5 лет. Бонус за каждый год составляет 1000 долларов.

//Инструкция:
//- Используйте цикл for, чтобы пройтись по каждому году от 1 до 5.
//- Выведите сообщение в консоль с указанием года и соответствующего бонуса.


/* console.log("Бонусы сотрудников компании 'Tech Innovators':");

for (let year = 1; year <= 5; year++) {
    let bonus = year * 1000;
    console.log(`За ${year} год работы: бонус ${bonus}$`);
} */


        

/* --------------------------while---------------------- */
//while (condition) {
    // condition - это условие
    // тут будет сам код который будет выполняться пока условие истинно
//}


/* let sheepCounted = 1

while (sheepCounted <= 10) {
    console.log(`Посчитано овец: ${sheepCounted}!`)
    sheepCounted++
} */

/* for (let i = 0; i <=10; i++) {
    console.log(i)
} */


    /* let number = Number(prompt("Введите число"))

for (let i = 3; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`)
} */ 



/* let sum = 0

for (let i = 1; i <= 100; i++) {
   sum += i
}
 console.log(`Сумма чисел равна: ${sum}`) */




/*  let accountBalance = 1000

 while (accountBalance > 0) {
    let input = prompt('Введите сумму для снятия')

    if (input === null) {
        alert('Операция отменена пользователем')
        break
    }

    let withdrawal = parseInt(input)


    if(isNaN(withdrawal)) {
        alert('Пожалуйста введите число!')
        continue
    }

    //if (withdrawal === 0) break

    if (withdrawal < 50) {
        alert('Минимальнай сумма для снятия: 50 рублей')
        continue
    } 

    if (withdrawal > accountBalance) {
        alert('Недостаточно средств на счёте.')
    } else {
        accountBalance -= withdrawal
        alert(`Вы сняли ${withdrawal} руб. Остаток на счёте: ${accountBalance} руб.`)
    }
 } */

/*  alert(` Процесс завершен. Остаток на счёте: ${accountBalance}`) */



/* for (let i = -5; i <= 5; i++) {
   if (i > 0) {
    break
   } 

   alert(i)
}
 */







let correctPassword = 'qwerty12345'
let attempts = 3 // максимальное количество попыток (3)
let input
let count = 0 // счётчик сделанных попыток
let lockoutTime = 5000 // Время блокировки в миллисекундах (5 сек)

while (count < attempts) {
    input = prompt('Введите пароль: ')
    if (input === correctPassword) {
        alert('Доступ разрешен')
        break
    } else {
        alert('Неправильный пароль')
    }
    count++
}

if (count === attempts) {
    alert('Доступ запрещен. Количество попыток исчерпано. Пожалуйста, подождите.')
    let start = Date.now() // Запоминаем текущее время в миллисекундах

    // Запускаем цикл ожидания
    while (Date.now() - start < lockoutTime) {
        // Ждём окончания времени блокировки
        // Просто ждём и ничего не делаем
    }
    alert('Вы можете попробовать снова')

    // Улучшеная записи. Ожидание которое не блокирует код на странице
/*     setTimeout(() => {
        alert('Вы можете попробовать снова')
        count - 0 //Сбрасывает счётчик
    }, lockoutTime) */
}




















