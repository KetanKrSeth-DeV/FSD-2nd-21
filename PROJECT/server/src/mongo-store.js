import mongoose from 'mongoose';
import { Course, Assignment } from './models.js';
import { createSeed } from './seed.js';

let connection;
const models = { courses: Course, assignments: Assignment };

export async function createMongoStore(uri) {
  if (!connection) {
    connection = mongoose.connect(uri).catch(error => { connection = undefined; throw error; });
  }
  await connection;
  const db = mongoose.connection.db;
  const markers = db.collection('workspace_initialization');
  if (process.env.SEED_DEMO_DATA !== 'false') {
    let initialize = false;
    try {
      await markers.insertOne({ _id: 'sample-v1' });
      initialize = true;
    } catch (error) {
      if (error.code !== 11000) throw error;
    }
    if (initialize) {
      try {
        const seed = createSeed();
        await Course.bulkWrite(seed.courses.map(item => ({ updateOne: {
          filter: { _id: item._id }, update: { $setOnInsert: item }, upsert: true,
        } })));
        await Assignment.bulkWrite(seed.assignments.map(item => ({ updateOne: {
          filter: { _id: item._id }, update: { $setOnInsert: item }, upsert: true,
        } })));
      } catch (error) {
        await markers.deleteOne({ _id: 'sample-v1' });
        throw error;
      }
    }
  }
  return {
    async list(name) { return models[name].find().lean(); },
    async find(name, id) { return models[name].findById(id).lean(); },
    async insert(name, item) { return (await models[name].create(item)).toObject(); },
    async update(name, id, item) {
      return models[name].findByIdAndUpdate(id, item, { new: true, runValidators: true }).lean();
    },
    async remove(name, id) { return (await models[name].deleteOne({ _id: id })).deletedCount > 0; },
  };
}
