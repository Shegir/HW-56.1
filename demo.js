import { asyncOperationDemo } from './main.js';

console.log('🎯 Демонстрація порядку виконання асинхронних операцій в Node.js\n');

console.log('Очікуваний порядок виконання:');
console.log('1. Синхронний код (Перший виклик, Останній виклик)');
console.log('2. process.nextTick');
console.log('3. setImmediate');
console.log('4. setTimeout(0)\n');

console.log('Реальний порядок виконання:');
asyncOperationDemo(operation => {
    console.log(`✅ ${operation}`);
});

// Додаткова демонстрація
setImmediate(() => {
    console.log('\n📚 Пояснення:');
    console.log('- process.nextTick: виконується ПІСЛЯ поточного коду, але ПЕРЕД наступною фазою циклу подій');
    console.log('- setImmediate: виконується в фазі "check" циклу подій');
    console.log('- setTimeout(0): виконується в фазі "timers" наступного циклу подій');
});