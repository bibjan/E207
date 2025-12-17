const forumModel = require('../models/forumModels');

async function getAll(req, res) {
    const sort = req.query.sort || 'dateDesc';
    const searchTitle = req.query.searchTitle ? String(req.query.searchTitle).trim() : '';
    const searchUser = req.query.searchUser ? String(req.query.searchUser).trim() : '';

    const safeSearchTitle = searchTitle.replace(/[^a-zA-Z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ _-]/g, '').slice(0, 50);
    const safeSearchUser = searchUser.replace(/[^a-zA-Z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ _-]/g, '').slice(0, 50);

    let posts = await forumModel.getAllPosts(sort);
    if (safeSearchTitle) {
        posts = posts.filter(post => post.title && post.title.toLowerCase().includes(safeSearchTitle.toLowerCase()));
    }
    if (safeSearchUser) {
        posts = posts.filter(post => post.author && post.author.toLowerCase().includes(safeSearchUser.toLowerCase()));
    }
    res.render('posts/index', { posts, search: safeSearchTitle, searchUser: safeSearchUser });
}

function getAddForm(req, res) {
    res.render('posts/new');
}

async function postAdd(req, res) {
    const author = req.session.username;
    const { title, content } = req.body;
    await forumModel.addPost(title, author, content);
    res.redirect('/');
}

async function showUsername(req, res) {
    const posts = await forumModel.showUsername(req.params.username);
    const userSession = req.session.username ? { username: req.session.username } : null;
    res.render('posts/username', { user: posts, username: req.params.username, userSession })
}

async function getEditForm(req, res) {
    const post = await forumModel.getPostById(req.params.id);
    res.render('posts/edit', { post });
}

async function postEdit(req, res) {
    const author = req.session.username;
    const { title, content } = req.body;
    await forumModel.updatePost(req.params.id, title, author, content );
    res.redirect('/');
}

async function deletePost(req, res) {
    await forumModel.deletePost(req.params.id)
    res.redirect('/');
}

module.exports = { getAll, getAddForm, postAdd, getEditForm, postEdit, deletePost, showUsername }