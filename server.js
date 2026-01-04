const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Book Schema
const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  genre: String,
  year: Number,
  available: Boolean
});

// Book Model
const Book = mongoose.model("Book", bookSchema);

// INSERT – Add book
app.post("/books", async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.send("Book added successfully");
});

// READ – Get all books
app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// UPDATE – Update book by ID
app.put("/books/:id", async (req, res) => {
  await Book.findByIdAndUpdate(req.params.id, req.body);
  res.send("Book updated");
});

// DELETE – Delete book by ID
app.delete("/books/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.send("Book deleted");
});

// Server start
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
