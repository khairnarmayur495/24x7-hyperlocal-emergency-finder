const express = require('express');
const cors = require('cors');
require('dotenv').config();

const serviceRoutes = require('./routes/serviceRoutes');
const providerRoutes = require('./routes/providerRoutes');
const verifyRoutes = require('./routes/verifyRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: '24x7 Emergency Finder API is running' });
});

app.use('/api', serviceRoutes);
app.use('/api/provider', providerRoutes);
app.use('/api/verify', verifyRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));