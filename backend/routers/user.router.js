const express = require('express');
const router = express.Router();
const signUp = require('../controllers/signup.con');
const logIn = require('../controllers/login.con');
const profile = require('../controllers/profile.con');
const home = require('../controllers/home.con');
const update = require('../controllers/uplate.con');
const updateProfile = require('../controllers/img.update.com');

const upload = require('../middleware/img.midd');
const auth = require('../middleware/profile.auth');


router.post('/registration', upload.fields([
    {name: 'cover', maxCount: 1},
    {name: 'profile', maxCount: 1}
]), signUp);
router.post('/login', logIn);
router.get('/profile', auth, profile);
router.get('/home', auth, home);
router.put('/update', auth, update);
router.put('/updateimage', auth, upload.fields([
    {name: 'cover', maxCount: 1},
    {name: 'profile', maxCount: 1}
]), updateProfile);

module.exports = router;
