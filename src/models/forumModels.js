const { getDB } = require('../data/connection');
const { ObjectId } = require('mongodb');

async function getAllPosts(sort) {
    const db = getDB();
    let sortObj = { createdAt: -1 };
    if (sort === 'dateAsc') sortObj = { createdAt: 1 };
    if (sort === 'name') sortObj = { author: 1 };
    return await db.collection('posts')
        .find().sort(sortObj).toArray();
}

async function getPostById(id) {
    const db = getDB();
    return await db.collection('posts')
    .findOne({ _id: new ObjectId(id) });
}

async function showUsername(user) {
    const db = getDB();
    return await db.collection('posts')
    .find({ author: user }).toArray();
}


async function addPost(title, author, content) {
    const db = getDB();
    const date = new Date();
    const formattedDate = date.toLocaleDateString();
    const formatter = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit' });
    const formattedTime = formatter.format(date)
    const dateToDisplay = formattedDate + " " + formattedTime
    await db.collection('posts')
    .insertOne({ title, author, content, createdAt: dateToDisplay });
}

async function updatePost(id, title, author, content) {
    const db = getDB();
    await db.collection('posts')
    .updateOne(
        { _id: new ObjectId(id) },
        { $set: {title, author, content} }
    );
}

async function deletePost(id) {
    const db = getDB();
    await db.collection('posts')
    .deleteOne({ _id: new ObjectId(id) });
}

module.exports = { getAllPosts, getPostById, addPost, updatePost, deletePost, showUsername };
