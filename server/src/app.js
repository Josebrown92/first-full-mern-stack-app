/*  Express application setup with middleware and a basic route */
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// basic route for testing
app.get('/', (req, res) => {
  res.send('Server is running and connected to MongoDB');
});

module.exports = app;
