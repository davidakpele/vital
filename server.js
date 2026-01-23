const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;
const accounts = require('./data/dto');
app.use(cors());
app.use(express.json());

app.get('/api/accounts', (req, res) => {
  res.status(200).json(accounts);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});