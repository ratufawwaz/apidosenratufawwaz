const express = require('express');
const bodyParser = require('body-parser');
const dosenRoutes = require('./routes/dosen');
const db = require('./config/db'); // ⬅️ WAJIB ADA

const app = express();
app.use(bodyParser.json());

app.use('/api/dosen', dosenRoutes);

app.listen(3000, () => {
  console.log('Server jalan di http://localhost:3000');
});
