
const express = require('express');
const http = require('node:http');
const socket = require('socket.io')
const cors = require('cors');
const Socket = require('./models/socket');

const app = express();

const server = http.createServer(app);

const io = socket(server);
new Socket(io);
app.use(cors());

module.exports = server;