const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve all static files (HTML, CSS, JS, images) from the root directory
app.use(express.static(path.join(__dirname)));

// Route: PIN Portal (Register + Verify tab)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'bank-pin-portal.html'));
});

// Route: Multi-step Registration form
app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'bank-pin-registration.html'));
});

// Fallback: anything else → back to portal
app.get('*', (req, res) => {
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`RBC Calbayog PIN Portal running on port ${PORT}`);
});
