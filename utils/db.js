const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const url = 'mongodb+srv://dhanashrii:sakshi@cluster0.ihvyd4g.mongodb.net/test?appName=Cluster0';
    const conn = await mongoose.connect(url);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
