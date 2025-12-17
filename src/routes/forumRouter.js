const express = require('express');

const router = express.Router();
const forumController = require('../controllers/forumControllers');
const authController = require('../controllers/authController');

router.get('/', forumController.getAll);
router.get('/new', forumController.getAddForm);
router.post('/new', forumController.postAdd);

router.get('/register', authController.getRegisterForm);
router.post('/register', authController.postRegister);
router.get('/login', authController.getLoginForm);
router.post('/login', authController.postLogin);
router.get('/logout', authController.logout);

router.get('/error', authController.postRegister)
router.get('/:username/profile', forumController.showUsername);
router.get('/:id/edit', forumController.getEditForm);
router.post('/:id/edit', forumController.postEdit);
router.post('/:id/delete', forumController.deletePost);

module.exports = router;