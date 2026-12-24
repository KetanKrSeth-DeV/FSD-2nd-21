import { createMemoryStore } from './memory-store.js';
import { createMongoStore } from './mongo-store.js';

export function createStoreProvider(uri = process.env.MONGODB_URI) {
  let store;
  return async () => {
    if (!store) {
      store = uri ? createMongoStore(uri).catch(error => { store = undefined; throw error; })
        : Promise.resolve(createMemoryStore());
    }
    return store;
  };
}
