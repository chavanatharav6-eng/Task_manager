import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const Task = mongoose.model("Task", new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "", trim: true },
  completed: { type: Boolean, default: false },
}, { timestamps: true }));

const app = express();
app.use(cors());
app.use(express.json());

// Forward async errors to the error handler
const handle = (fn) => (req, res, next) => fn(req, res).catch(next);
const found = (res, task) =>
  task ? res.json(task) : res.status(404).json({ message: "Task not found" });

app.get("/api/tasks", handle(async (req, res) => {
  res.json(await Task.find().sort({ createdAt: -1 }));
}));

app.post("/api/tasks", handle(async (req, res) => {
  const { title, description } = req.body;
  res.status(201).json(await Task.create({ title, description }));
}));

app.put("/api/tasks/:id", handle(async (req, res) => {
  const { title, description, completed } = req.body;
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    JSON.parse(JSON.stringify({ title, description, completed })),
    { new: true, runValidators: true }
  );
  found(res, task);
}));

app.delete("/api/tasks/:id", handle(async (req, res) => {
  found(res, await Task.findByIdAndDelete(req.params.id));
}));

app.use((err, req, res, next) => {
  const bad = ["ValidationError", "CastError"].includes(err.name);
  res.status(bad ? 400 : 500).json({ message: bad ? err.message : "Server error" });
});

await mongoose.connect(process.env.MONGO_URI);
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
