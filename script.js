// Напишите HTTP сервер и реализуйте два обработчика, где:
// — По URL “/” будет возвращаться страница, на которой есть гиперссылка на вторую страницу по ссылке “/about”
// — А по URL “/about” будет возвращаться страница, на которой есть гиперссылка на первую страницу “/”
// — Также реализуйте обработку несуществующих роутов (404).
// — * На каждой странице реализуйте счетчик просмотров. Значение счетчика должно увеличиваться на единицу каждый раз, когда загружается страница.

const http = require('http');
let count1 = 0;
let count2 = 0;

const server = http.createServer((req, res) => {
    console.log('Запрос получен'); 
    if (req.url === '/') { // обращение к корню сайта
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8' });
        count1++;
        res.end(`<h1>Главная</h1>\n<a href="/about">Перейти на страницу about</a>\n<p>количество посещений страницы: ${count1}</p`);
    }
    else if (req.url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8' });
        count2++;
        res.end(`<h1>About</h1>\n<a href="/">Перейти на страницу Главная</a>\n<p>количество посещений страницы: ${count2}</p`);
    }
    else {
        res.writeHead(404, {
            'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>Страница не найдена 404</h1>');
    }
});

const port = '3000';

server.listen(port, () => {
    console.log(`Сервер запущен на порту ${port}`);
});