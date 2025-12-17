const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb://localhost:27017';
const client = new MongoClient(MONGODB_URI);

let db;

async function connectDB() {
    try {
        await client.connect();
        db = await client.db('posts');
        console.log("Połączono z MongoDB");
    }    
    catch (err) {
        console.log("Błąd połączenia z MongoDB", err);
    }
}

function getDB() {
    if (!db) throw new Error("Baza danych nie jest połączona!");
    return db;
}

module.exports = { connectDB, getDB };
