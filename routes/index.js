const express = require("express");
const router = express.Router();

// Initial student data
let students = [
  { id: 1, name: "Arun", department: "CSE", age: 20 },
  { id: 2, name: "Priya", department: "ECE", age: 21 }
];

// Get all students
router.get("/", (req, res) => {
  res.json(students);
});

// Add a new student
router.post("/", (req, res) => {
  const newStudent = req.body;

  // Simple validation
  if (!newStudent.id || !newStudent.name || !newStudent.department || !newStudent.age) {
    return res.status(400).json({ message: "All fields are required" });
  }

  students.push(newStudent);
  res.json({ message: "Student added", student: newStudent });
});

module.exports = router;
