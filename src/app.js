const express = require('express');
const bodyParser = require('body-parser');
const path = require("path");
const app = express();

app.use(bodyParser.json());

const logger = require('./middleware/logger');
const authenticate = require('./middleware/authorization');


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname + '/index.html'));
});

app.use(logger);

app.get('/public', (req, res) => {
    res.json({ message: 'This is a public route. No authenication required!' });
});

app.get('/protected', authenticate, (req, res) => {
  res.json({ message: 'Access granted to protected route!' });
});

const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});