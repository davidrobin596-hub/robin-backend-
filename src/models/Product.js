import { ObjectId } from 'mongodb';
import { getDB } from '../config/db.js';

export class Product {
  static async findAll(filter = {}, limit = 20, skip = 0) {
    const db = getDB();
    return await db.collection('products')
      .find(filter)
      .limit(limit)
      .skip(skip)
      .toArray();
  }

  static async findById(id) {
    const db = getDB();
    return await db.collection('products').findOne({ _id: new ObjectId(id) });
  }

  static async create(productData) {
    const db = getDB();
    const result = await db.collection('products').insertOne({
      ...productData,
      createdAt: new Date()
    });
    return result;
  }

  static async search(query) {
    const db = getDB();
    return await db.collection('products')
      .find({
        $or: [
          { name: { $regex: query, $options: 'i' } },
          { category: { $regex: query, $options: 'i' } },
          { description: { $regex: query, $options: 'i' } }
        ]
      })
      .toArray();
  }
}
