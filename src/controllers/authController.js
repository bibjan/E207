const userModel = require('../models/userModel');


function getRegisterForm(req, res) {
    res.render('posts/register', { error: null });
}

async function postRegister(req, res) {
    const { username, password, confirmPassword, age } = req.body;

    if (!userModel.validateUsername(username)) {
        return res.render('posts/error', {
            error: 'Nazwa użytkownika: 3-20 znaków, litery/cyfry/_'
        });
    }
    if (!userModel.validatePassword(password)) {
        return res.render('posts/error', {
            error: 'Hasło: min. 6 znaków, 1 duża litera i 1 znak specjalny'
        });
    }
    if (password !== confirmPassword) {
        return res.render('posts/error', {
            error: 'Hasła nie są identyczne'
        });
    }
    if (!age || isNaN(age) || Number(age) < 13) {
        return res.render('posts/error', {
            error: 'Musisz mieć co najmniej 13 lat, aby korzystać z forum.'
        });
    }
    const existingUser = await userModel.findUserByUsername(username);
    if (existingUser) {
        return res.render('posts/error', {
            error: 'Nazwa użytkownika zajęta'
        });
    }
    await userModel.createUser(username, password, age);
    res.redirect('/login');
}

function getLoginForm(req, res) {
    res.render('posts/login', { error: null });
}

async function postLogin(req, res) {
    const { username, password } = req.body;
    if (!userModel.validateUsername(username)) {
        return res.render('posts/error', {
            error: 'Nieprawidłowa nazwa użytkownika lub hasło'
        });
    }
    const user = await userModel.findUserByUsername(username);
    if (!user) {
        return res.render('posts/error', {
            error: 'Nieprawidłowa nazwa użytkownika lub hasło'
        });
    }
    const isValidPassword = await userModel.verifyPassword(password, user.password);
    if (!isValidPassword) {
        return res.render('posts/error', {
            error: 'Nieprawidłowa nazwa użytkownika lub hasło'
        });
    }
    req.session.userId = user._id;
    req.session.username = user.username;
    res.redirect('/');
}

function logout(req, res) {
    req.session.destroy((err) => {
        if (err) {
            console.log('Błąd wylogowania:', err);
        }
        res.redirect('/');
    });
}

function isAuthenticated(req, res, next) {
    if (req.session.userId) {
        return next();
    }
    res.redirect('/login');
}

module.exports = { getRegisterForm, postRegister, getLoginForm, postLogin, logout, isAuthenticated };
