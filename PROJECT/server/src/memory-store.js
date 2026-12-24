import { createSeed } from './seed.js';

export function createMemoryStore(seed = createSeed()) {
  const collections = {
    courses: new Map(seed.courses.map(item => [item._id, { ...item }])),
    assignments: new Map(seed.assignments.map(item => [item._id, { ...item }])),
  };
  return {
    async list(name) { return [...collections[name].values()].map(item => ({ ...item })); },
    async find(name, id) { const item = collections[name].get(id); return item ? { ...item } : null; },
    async insert(name, item) { collections[name].set(item._id, { ...item }); return { ...item }; },
    async update(name, id, item) {
      if (!collections[name].has(id)) return null;
      collections[name].set(id, { ...item, _id: id });
      return { ...item, _id: id };
    },
    async remove(name, id) { return collections[name].delete(id); },
  };
}
