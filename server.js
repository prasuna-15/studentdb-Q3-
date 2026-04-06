const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/placementDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

// Create Schema
const studentSchema = new mongoose.Schema({
  name: String,
  department: String,
  company: String,
  package: Number,
  status: String
});

// Create Model
const Student = mongoose.model("Student", studentSchema);

// ➕ Add Student API
app.post("/add", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.send("Student Added");
  } catch (err) {
    res.status(500).send(err);
  }
});

// 📋 Get All Students API
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Server Start
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});