const express = require('express');
const path = require('path');
const session = require('express-session');
const app = express();
const forumRouter = require('./routes/forumRouter');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, '../public')));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
    secret: 'twoj-tajny-klucz-zmien-na-produkcji',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: false,
        maxAge: 24 * 60 * 60 * 1000 
    }
}));

app.use((req, res, next) => {
    res.locals.user = req.session.userId ? {
        id: req.session.userId,
        username: req.session.username
    } : null;
    next();
});

app.use('/', forumRouter);

app.use((req, res) => {
    res.status(404).render('posts/error', { error: 'Nie znaleziono strony.' });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render('posts/error', { error: 'Błąd serwera.' });
});

module.exports = app;