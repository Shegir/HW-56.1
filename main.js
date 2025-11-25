
console.log('#55. JavaScript homework example file');

/**
 * Функція, яка ілюструє використання асинхронних API Node.js
 * Демонструє порядок виконання асинхронних операцій в циклі подій Node.js
 * @param {Function} callback - Функція зворотнього виклику
 */
function asyncOperationDemo(callback) {
  console.log('Перший виклик');

  // process.nextTick - виконується миттєво після поточних операцій
  process.nextTick(() => {
    console.log('Виконано nextTick');
    if (typeof callback === 'function') {
      callback('nextTick');
    }
  });

  // setImmediate - виконується на наступному циклі подій
  setImmediate(() => {
    console.log('Виконано setImmediate');
    if (typeof callback === 'function') {
      callback('setImmediate');
    }
  });

  // setTimeout з затримкою 0
  setTimeout(() => {
    console.log('Виконано setTimeout');
    if (typeof callback === 'function') {
      callback('setTimeout');
    }
  }, 0);

  console.log('Останній виклик');
}

// Демонстрація роботи функції
console.log('\n=== Демонстрація роботи функції ===');
asyncOperationDemo(operation => {
  console.log(`Завершено виконання: ${operation}`);
});

export { asyncOperationDemo };