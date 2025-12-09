const WebSocket = require('ws');
const server = new WebSocket.Server({ port: 3000 });
const clients = new Set();

// Функція для розсилки повідомлень усім клієнтам
function broadcast(data) {
    for (let client of clients) {
        if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(data));
        }
    }
}

server.on('connection', (ws) => {
    clients.add(ws);
    console.log('Нове з’єднання встановлено');

    // ЗАВДАННЯ 1: Сповіщення про приєднання нового користувача
    broadcast({ type: 'system', text: '🟢 Новий користувач приєднався до чату' });

    ws.on('message', (messageBuffer) => {
        // Перетворюємо буфер у рядок (важливо для нових версій ws)
        const messageText = messageBuffer.toString();
        console.log('Отримано:', messageText);

        // Розсилаємо звичайне повідомлення
        broadcast({ type: 'message', text: messageText });
    });

    // ЗАВДАННЯ 3: Обробка помилок
    ws.on('error', (err) => {
        console.error('Помилка WebSocket з’єднання:', err);
    });

    ws.on('close', () => {
        clients.delete(ws);
        console.log('Клієнт від’єднався');
        
        // ЗАВДАННЯ 1: Сповіщення про вихід користувача
        broadcast({ type: 'system', text: '🔴 Користувач залишив чат' });
    });
});

console.log('WebSocket сервер запущений на ws://localhost:3000');