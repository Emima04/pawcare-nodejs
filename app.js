const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());
app.use(express.static('public'));

mongoose.connect(process.env.MONGO_URL || 'mongodb://mongo:27017/pawcare')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection:', err.message));

app.get('/health', (req, res) => res.json({status:'Healthy'}));

app.listen(3000, '0.0.0.0', () => console.log('PawCare running on port 3000'));
