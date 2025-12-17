
const { getDB } = require('../data/connection');
const bcrypt = require('bcrypt');

const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;

const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{6,}$/;

function validateUsername(username) {
    return usernameRegex.test(username);
}

function validatePassword(password) {
    return passwordRegex.test(password);
}

async function findUserByUsername(username) {
    const db = getDB();
    return await db.collection('users')
    .findOne({ username });
}

async function createUser(username, password, age) {
    const db = getDB();
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = {
        username,
        password: hashedPassword,
        age: Number(age),
        createdAt: new Date()
    };
    await db.collection('users').insertOne(user);
    return user;
}

async function verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
}

module.exports = { validateUsername, validatePassword, findUserByUsername, createUser, verifyPassword };
