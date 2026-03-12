const express = require('express');
const cors = require('cors');
const router = require('./routers/user.router');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/',router);
app.use('/images', express.static('images'));


module.exports = app;