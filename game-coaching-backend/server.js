// cd C:\Users\arsen\Desktop\game_coaching_project\game-coaching-backend
// node server.js

console.log("=== SERVER.JS STARTED ==="); // первая строка

const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');
const crypto = require('crypto');
const path = require('path');

const app = express();

// ПРАВИЛЬНОЕ ПОДКЛЮЧЕНИЕ К users.db
const db = new sqlite3.Database(path.join(__dirname, 'users.db'));

// === таблица winners (если нет)
db.run(`
  CREATE TABLE IF NOT EXISTS winners (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    prize TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )
`);

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            confirmed INTEGER DEFAULT 0,
            confirmation_token TEXT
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

// DRH: раздаём статические файлы из корня проекта
app.use(express.static(path.join(__dirname, '..')));

// DRH: чтобы GET / всегда отдавал index.html из корня
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});


app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

app.use(express.static(path.join(__dirname, '..')));

app.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    if (password.length < 8) {
        return res.status(400).json({ message: "Пароль должен содержать минимум 8 символов." });
    }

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

        const hashedPassword = await bcrypt.hash(password, 10);
        const confirmationToken = crypto.randomBytes(32).toString('hex');

        db.run(
            `INSERT INTO users (username, email, password, confirmed, confirmation_token) VALUES (?, ?, ?, 0, ?)`,
            [username, email, hashedPassword, confirmationToken],
            function(err) {
                if (err) {
                    console.error(err.message);
                    return res.status(400).json({ message: "Ошибка при регистрации." });
                }

                // Отправляем email
                let transporter = nodemailer.createTransport({
                    service: 'gmail',
                    auth: {
                        user: 'questionsoffers79@gmail.com',
                        pass: 'lcrrqipvaqjoplkd' 
                    }
                });

                let mailOptions = {
                    from: '"Game Coaching" <questionsoffers79@gmail.com>',
                    to: email,
                    subject: 'Подтверждение регистрации',
                    html: `<p>Здравствуйте! Подтвердите регистрацию:</p>
                           <a href="http://localhost:3000/confirm?token=${confirmationToken}">Подтвердить</a>`
                };

                transporter.sendMail(mailOptions, (error, info) => {
                    if (error) {
                        console.error(error);
                        return res.status(500).json({ message: 'Ошибка при отправке письма.' });
                    }

                    // ВОТ ЭТА СТРОКА — главное — ОСТАВЛЯЕШЬ!
                    res.json({ message: 'Регистрация успешна! Проверьте почту для подтверждения.' });
                });
            }
        );
    });
});

app.post('/login', (req, res) => {
    const { login, password } = req.body;

    db.get(
        'SELECT * FROM users WHERE (email = ? OR username = ?) AND confirmed = 1',
        [login, login],
        async (err, row) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: 'Ошибка сервера' });
            }

            if (row) {
                const match = await bcrypt.compare(password, row.password);

                if (match) {
                    console.log('Успешный вход для пользователя:', row.username);

                    // Вот тут отправляем nickname (username) чтобы клиент мог показывать в профиле
                    res.json({
                        message: 'Успешный вход',
                        nickname: row.username,
                        description: 'Описание пока пустое', // можно потом брать из БД
                        links: {
                            telegram: '',
                            vk: '',
                            discord: ''
                        }
                    });
                } else {
                    console.log('Неверный пароль');
                    res.status(401).json({ message: 'Неверный пароль' });
                }
            } else {
                console.log('Пользователь не найден или не подтверждён');
                res.status(401).json({ message: 'Пользователь не найден или не подтверждён' });
            }
        }
    );
});


 

app.get('/confirm', (req, res) => {
    const token = req.query.token;

    db.run(`UPDATE users SET confirmed = 1, confirmation_token = NULL WHERE confirmation_token = ?`, [token], function(err) {
        if (err) {
            console.error(err.message);
            return res.status(500).send('Ошибка подтверждения.');
        }

        if (this.changes === 0) {
            return res.status(400).send('Неверный или устаревший токен.');
        }

        db.get(`SELECT username FROM users WHERE confirmed = 1 AND confirmation_token IS NULL ORDER BY id DESC LIMIT 1`, [], (err2, row) => {
            if (err2 || !row) {
                console.error(err2);
                return res.status(500).send('Ошибка при получении имени пользователя.');
            }

            res.send(`
                <html>
                    <body>
                        <p>Подтверждение прошло успешно! Выполняется вход...</p>
                        <script>
                            localStorage.setItem('isLoggedIn', 'true');
                            localStorage.setItem('nickname', '${row.username}');
                            window.location.href = '/index.html';
                        </script>
                    </body>
                </html>
            `);
        });
    });
});

app.post('/request-reset-password', (req, res) => {
    const { email } = req.body;

    db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, row) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ message: "Ошибка сервера" });
        }

        if (!row) {
            return res.status(400).json({ message: "Пользователь с такой почтой не найден." });
        }

        const resetToken = crypto.randomBytes(32).toString('hex');

        db.run(`UPDATE users SET confirmation_token = ? WHERE email = ?`, [resetToken, email], function(err) {
            if (err) {
                console.error(err.message);
                return res.status(500).json({ message: "Ошибка при генерации токена." });
            }

            let transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: 'questionsoffers79@gmail.com',
                    pass: 'lcrrqipvaqjoplkd'
                }
            });

            let mailOptions = {
                from: '"Game Coaching" <questionsoffers79@gmail.com>',
                to: email,
                subject: 'Сброс пароля — Game Coaching',
                html: `<p>Вы запросили сброс пароля. Нажмите на ссылку ниже:</p>
                       <a href="http://localhost:3000/reset-password.html?token=${resetToken}">Сбросить пароль</a>`
            };

            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.error(error);
                    return res.status(500).json({ message: 'Ошибка при отправке письма.' });
                }
                res.json({ message: 'Письмо для сброса пароля отправлено! Проверьте почту.' });
            });
        });
    });
});

app.post('/reset-password', async (req, res) => {
    const { token, newPassword } = req.body;

    if (newPassword.length < 8) {
        return res.status(400).json({ message: "Пароль должен содержать минимум 8 символов." });
    }

    db.get(`SELECT * FROM users WHERE confirmation_token = ?`, [token], async (err, row) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ message: "Ошибка сервера" });
        }

        if (!row) {
            return res.status(400).json({ message: "Недействительный или устаревший токен." });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        db.run(`UPDATE users SET password = ?, confirmation_token = NULL WHERE id = ?`, [hashedPassword, row.id], function(err) {
            if (err) {
                console.error(err.message);
                return res.status(500).json({ message: "Ошибка при сбросе пароля." });
            }
            res.json({ message: "Пароль успешно сброшен!" });
        });
    });
});


app.post('/request-reset', (req, res) => {
  const { email } = req.body || {};
  if (!email) {
    return res.status(400).json({ message: 'Укажите email' });
  }
  console.log('ЗАПРОС НА СБРОС:', email);
  // пока просто имитация успеха
  res.json({ ok: true, message: 'Если почта существует, ссылка отправлена.' });
});



// === DRH: Health-check (проверка, жив ли сервер) ===
app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

// === DRH: Заглушка для восстановления пароля ===
app.post('/request-reset', (req, res) => {
  const { email } = req.body || {};
  if (!email) {
    return res.status(400).json({ message: 'Укажите email' });
  }
  console.log('Запрос на сброс пароля:', email);
  // Пока только имитация ответа (отправки письма ещё нет)
  return res.json({ ok: true, message: 'Если почта существует, ссылка отправлена.' });
});

// === DRH: Раздача статики из корня ===
app.use(express.static(path.join(__dirname, '..')));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});



app.listen(3000, async () => {
    console.log('Сервер запущен на http://localhost:3000');
    app.get('/api/health', (req,res) => res.json({ ok: true }));
    

    const open = (await import('open')).default;
    open('http://localhost:3000/index.html', { app: { name: 'chrome' } });
});



