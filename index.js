const express = require('express');
const app  = express();
const http = require('http');
const cors = require('cors');
require('dotenv').config();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//app.use('/skins'   , require('./router/skins.router.js'));
app.use('/athlete' , require('./router/athlete.router.js'));
app.use('/powerups', require('./router/powerups.router.js'));

http.createServer(app).listen(7000);
