const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']); // fixes SRV lookup failures on some networks

require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});