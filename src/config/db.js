import { MongoClient } from 'mongodb';

let db;

export async function connectDB() {
  try {
    const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    await client.connect();
    db = client.db('ecommerce');
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}

export function getDB() {
  return db;
}
