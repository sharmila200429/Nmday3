const express = require("express");
const router = express.Router();

let students = [
  { id: 1, name: "Arun", department: "CSE", age: 20 },
  { id: 2, name: "Priya", department: "ECE", age: 21 }
];

router.get("/", (req, res) => {
  res.json(students);
});

// POST new student
router.post("/", (req, res) => {
  students.push(req.body);
  res.json({ message: "Student added", student: req.body });
});

module.exports = router;
