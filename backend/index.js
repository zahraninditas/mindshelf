const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const bookRoutes = require('./routes/books');

const app = express();
const PORT = 5000; // Backend jalan di port 5000

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/books', bookRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
