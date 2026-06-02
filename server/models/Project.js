import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  tags: [String],
  live: String,
  github: String,
  featured: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Project', ProjectSchema);
