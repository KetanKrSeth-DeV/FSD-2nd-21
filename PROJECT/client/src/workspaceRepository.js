import { api } from './api.js';

const key = 'studylane-demo-workspace-v1';
let mode = 'mongodb';
let demo;

function persist() {
  localStorage.setItem(key, JSON.stringify(demo));
}

export const workspaceRepository = {
  async load() {
    const data = await api.workspace();
    mode = data.storageMode;
    if (mode === 'demo') {
      try { demo = JSON.parse(localStorage.getItem(key) || 'null'); } catch { demo = null; }
      if (!Array.isArray(demo?.courses) || !Array.isArray(demo?.assignments)) {
        demo = { courses: data.courses, assignments: data.assignments };
        persist();
      }
      return { ...demo, storageMode: mode };
    }
    return data;
  },
  async save(collection, values, id) {
    if (mode !== 'demo') return id ? api.update(collection, id, values) : api.create(collection, values);
    const current = id ? demo[collection].find(row => row._id === id) : {};
    if (!current) throw new Error('Item not found.');
    const item = { ...current, ...values, _id: id || crypto.randomUUID() };
    if (collection === 'courses') {
      item.code = item.code.trim().toUpperCase();
      item.name = item.name.trim();
      if (!item.code || !item.name) throw new Error('Enter a course code and name.');
      if (demo.courses.some(c => c.code === item.code && c._id !== item._id)) throw new Error('A course with this code already exists.');
    } else {
      item.title = item.title.trim();
      if (!item.title || !item.dueDate) throw new Error('Enter a title and due date.');
      if (!demo.courses.some(c => c._id === item.courseId)) throw new Error('Course not found.');
    }
    demo[collection] = id ? demo[collection].map(row => row._id === id ? item : row) : [...demo[collection], item];
    persist();
    return item;
  },
  async remove(collection, id) {
    if (mode !== 'demo') return api.remove(collection, id);
    if (collection === 'courses' && demo.assignments.some(a => a.courseId === id)) {
      throw new Error('Move or delete this course’s assignments first.');
    }
    demo[collection] = demo[collection].filter(row => row._id !== id);
    persist();
  },
};
