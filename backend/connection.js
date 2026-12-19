const mongoose = require('mongoose');
const dns = require('dns');

// Configure DNS resolvers for reliable MongoDB Atlas SRV lookups
try {
  dns.setServers(['1.1.1.1', '8.8.8.8']);
} catch (e) {
  // If platform prevents setting servers, proceed with system default
}

const url =
  process.env.MONGODB_URI ||
  'mongodb+srv://shresthh53_db_user:shresth9125@cluster0.lkzszgp.mongodb.net/api?retryWrites=true&w=majority';

// Mongoose connection event hooks
mongoose.connection.on('connected', () => {
  console.log('✅ MongoDB Database connected successfully');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB connection error:', err.message);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ MongoDB connection lost. Reconnecting...');
});

// Asynchronous connection with reasonable timeout
mongoose
  .connect(url, {
    serverSelectionTimeoutMS: 10000,
  })
  .catch((err) => {
    console.error('Initial MongoDB connection error:', err.message);
  });

module.exports = mongoose;
