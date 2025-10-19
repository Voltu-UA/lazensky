const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set view engine to EJS
app.set('view engine', 'ejs');

// Serve static files from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Define a route for the root path
app.get('/', (req, res) => {
  res.render('index'); // Renders the 'index.ejs' file
});

app.get('/terms', (req, res) => {
  res.render('terms', { buildingName: 'Лазеньський Дім' });
});

app.get('/contacts', (req, res) => {
  res.render('contacts', { buildingName: 'Лазеньський Дім' });
});

app.get('/about', (req, res) => {
  res.render('about', { buildingName: 'Лазеньський Дім' });
});

app.get('/news', (req, res) => {
  res.render('news', { buildingName: 'Лазеньський Дім' });
});

app.get('/appartment-layout', (req, res) => {
  res.render('appartment-layout', { buildingName: 'Лазеньський Дім' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
