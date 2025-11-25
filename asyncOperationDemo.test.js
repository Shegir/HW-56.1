import { asyncOperationDemo } from './main.js';

describe('asyncOperationDemo', () => {
    let originalConsoleLog;
    let consoleOutput = [];

    beforeEach(() => {
        // Зберігаємо оригінальний console.log
        originalConsoleLog = console.log;
        consoleOutput = [];

        // Мокаємо console.log для перехоплення виводу
        console.log = jest.fn((...args) => {
            const message = args.join(' ');
            consoleOutput.push(message);
            originalConsoleLog(message);
        });
    });

    afterEach(() => {
        // Відновлюємо оригінальний console.log
        console.log = originalConsoleLog;
        consoleOutput = [];
        jest.clearAllTimers();
    });

    test('should log correct synchronous messages', () => {
        asyncOperationDemo();

        // Перевіряємо синхронні виклики
        expect(consoleOutput[0]).toBe('#55. JavaScript homework example file');
        expect(consoleOutput[1]).toBe('');
        expect(consoleOutput[2]).toBe('=== Демонстрація роботи функції ===');
        expect(consoleOutput[3]).toBe('Перший виклик');
        expect(consoleOutput[4]).toBe('Останній виклик');
    });

    test('should call callback for all async operations', (done) => {
        const callback = jest.fn();

        asyncOperationDemo(callback);

        // Використовуємо setImmediate для перевірки асинхронних операцій
        setImmediate(() => {
            try {
                // Перевіряємо, що callback був викликаний для всіх операцій
                expect(callback).toHaveBeenCalledTimes(3);
                expect(callback).toHaveBeenCalledWith('nextTick');
                expect(callback).toHaveBeenCalledWith('setImmediate');
                expect(callback).toHaveBeenCalledWith('setTimeout');
                done();
            } catch (error) {
                done(error);
            }
        });
    });

    test('should log all async operation messages', (done) => {
        asyncOperationDemo();

        setImmediate(() => {
            try {
                // Перевіряємо логування всіх асинхронних операцій
                expect(consoleOutput).toContain('Виконано nextTick');
                expect(consoleOutput).toContain('Виконано setImmediate');
                expect(consoleOutput).toContain('Виконано setTimeout');
                done();
            } catch (error) {
                done(error);
            }
        });
    });

    test('should not throw error when callback is not provided', () => {
        expect(() => {
            asyncOperationDemo();
        }).not.toThrow();
    });

    test('should execute operations in correct order', (done) => {
        const executionOrder = [];

        const callback = (operation) => {
            executionOrder.push(operation);
        };

        asyncOperationDemo(callback);

        setImmediate(() => {
            try {
                // Перевіряємо правильний порядок виконання
                expect(executionOrder[0]).toBe('nextTick');
                expect(executionOrder[1]).toBe('setImmediate');
                expect(executionOrder[2]).toBe('setTimeout');
                done();
            } catch (error) {
                done(error);
            }
        });
    });
});