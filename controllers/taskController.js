const Task = require("../models/Task");

const allowed = ["title", "description", "dueDate", "isCompleted"];

const pick = (body) =>
  Object.fromEntries(
    Object.entries(body).filter(([key]) => allowed.includes(key))
  );

const getUserId = (req) => req.user.id || req.user.userId || req.user._id;

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: getUserId(req) }).sort({
      createdAt: -1,
    });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...pick(req.body),
      user: getUserId(req),
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: getUserId(req) },
      pick(req.body),
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: getUserId(req),
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };