// cd C:\Users\arsen\Desktop\game_coaching_project\game-coaching-backend
// node server.js

console.log("=== SERVER.JS STARTED ==="); // первая строка

const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');

const app = express();
const db = new sqlite3.Database('./users.db');

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    `, (err) => {
        if (err) {
            console.error("Ошибка создания таблицы", err.message);
        } else {
            console.log("Таблица users готова");
        }
    });
});

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

app.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    if (password.length < 8) {
        return res.status(400).json({ message: "Пароль должен содержать минимум 8 символов." });
    }

    // Проверяем вручную, есть ли такой email или username
    db.get(`SELECT * FROM users WHERE username = ? OR email = ?`, [username, email], async (err, row) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ message: "Ошибка сервера" });
        }

        if (row) {
            if (row.username === username) {
                return res.status(400).json({ message: "Пользователь с таким именем уже существует." });
            } else if (row.email === email) {
                return res.status(400).json({ message: "Email уже используется." });
            }
        }

        // Если всё ок → хэшируем пароль → вставляем нового пользователя
        const hashedPassword = await bcrypt.hash(password, 10);

        db.run(
            `INSERT INTO users (username, email, password) VALUES (?, ?, ?)`,
            [username, email, hashedPassword],
            function(err) {
                if (err) {
                    console.error(err.message);
                    return res.status(400).json({ message: "Ошибка при регистрации." });
                }
                res.json({ message: "Регистрация успешна!" });
            }
        );
    });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;

    db.get(`SELECT * FROM users WHERE username = ?`, [username], async (err, row) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ message: "Ошибка сервера" });
        }
        if (!row) {
            return res.status(400).json({ message: "Пользователь не найден" });
        }

        const valid = await bcrypt.compare(password, row.password);

        if (valid) {
            res.json({ message: "Вход выполнен!" });
        } else {
            res.status(400).json({ message: "Неверный парол или имя" });
        }
    });
});

app.listen(3000, () => {
    console.log('Сервер запущен на http://localhost:3000');
});