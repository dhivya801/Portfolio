import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import ProjectModel from './models/Project.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || process.env.MONGO || '';

let dbConnected = false;
let inMemoryProjects = [];

async function tryConnect() {
  if (!MONGO) {
    console.warn('MONGO_URI not set — running with in-memory fallback.');
    return;
  }
  try {
    await mongoose.connect(MONGO, { dbName: process.env.MONGO_DB || undefined });
    dbConnected = true;
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error — running with in-memory fallback.', err.message);
  }
}

await tryConnect();

// Helper to choose storage
const Storage = {
  async list() {
    if (dbConnected) return ProjectModel.find().sort({ createdAt: -1 });
    return inMemoryProjects.slice().reverse();
  },
  async create(data) {
    if (dbConnected) return ProjectModel.create(data);
    const item = { ...data, _id: String(Date.now()), createdAt: new Date(), updatedAt: new Date() };
    inMemoryProjects.push(item);
    return item;
  },
  async get(id) {
    if (dbConnected) return ProjectModel.findById(id);
    return inMemoryProjects.find(p => p._id === id) || null;
  },
  async update(id, data) {
    if (dbConnected) return ProjectModel.findByIdAndUpdate(id, data, { new: true });
    const idx = inMemoryProjects.findIndex(p => p._id === id);
    if (idx === -1) return null;
    inMemoryProjects[idx] = { ...inMemoryProjects[idx], ...data, updatedAt: new Date() };
    return inMemoryProjects[idx];
  },
  async remove(id) {
    if (dbConnected) return ProjectModel.findByIdAndDelete(id);
    inMemoryProjects = inMemoryProjects.filter(p => p._id !== id);
    return true;
  }
};

app.get('/api/health', (req, res) => {
  res.json({ ok: true, dbConnected });
});

app.get('/api/projects', async (req, res) => {
  const list = await Storage.list();
  res.json(list);
});

app.post('/api/projects', async (req, res) => {
  try {
    const created = await Storage.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/projects/:id', async (req, res) => {
  const p = await Storage.get(req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

app.put('/api/projects/:id', async (req, res) => {
  const updated = await Storage.update(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Not found' });
  res.json(updated);
});

app.delete('/api/projects/:id', async (req, res) => {
  await Storage.remove(req.params.id);
  res.status(204).end();
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}. DB connected: ${dbConnected}`));
