const http = require("http");
const fs = require("fs");

// Загружаем данные при старте сервера
const data = fs.readFileSync("./data/tasks.json", "utf-8");
const tasks = JSON.parse(data);

const server = http.createServer((req, res) => {
    // Обработка маршрута GET /api/tasks
    if (req.method === "GET" && req.url === "/api/tasks") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(tasks));
        return;
    }

    // Обработка всех остальных маршрутов (404)
    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: "Маршрут не найден" }));
});

const port = process.env.PORT || 3000;
server.listen(port, "0.0.0.0", () => {
    console.log(`Сервер запущен на порту ${port}`);
});