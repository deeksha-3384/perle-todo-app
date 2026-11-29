require('dotenv').config();

// Some home networks fail to resolve MongoDB Atlas addresses.
// Set USE_PUBLIC_DNS=true in your local .env to work around it.
if (process.env.USE_PUBLIC_DNS === 'true') {
  require('dns').setServers(['8.8.8.8', '1.1.1.1']);
}

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});