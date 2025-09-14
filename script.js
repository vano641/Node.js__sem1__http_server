// http server + обработка url(запросы на конкретную страницу)

const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') { // обращение к корню сайта
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>Hello World</h1>');
    }
    else if (req.url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>Hello, my name is Ivan</h1>');
    }
    else {
        res.writeHead(404, {
            'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>Страница не найдена 404</h1>');
    }
});

const port = '3000';

server.listen(port);