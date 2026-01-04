const express = require("express");
const cors = require("cors"); // <-- import cors
const studentRoutes = require("./routes/index");

const app = express();
const PORT = 3000;

app.use(cors()); // <-- enable CORS
app.use(express.json());

// Optional root route
app.get("/", (req, res) => {
  res.send("Welcome! Use /students to see student data");
});

// Student routes
app.use("/students", studentRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:3000`);
});
