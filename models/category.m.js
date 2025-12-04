import db from './db.js';
const TABLE_NAME = 'categories';

export default {
  // Retrieve all categories
  all: async () => {
    return await db(TABLE_NAME).select('*');
  },
  create : async (category) => {
    return await db(TABLE_NAME).insert(category);
  },
  update: async (id, category) => { 
    return await db(TABLE_NAME).where({ id }).update(category);
  },
  delete: async (id) => {
    return await db(TABLE_NAME).where({ id }).del();
  }
};