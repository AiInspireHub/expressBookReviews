const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Get the book list available in the shop
public_users.get('/', (req, res) => {
  return res.status(200).json(books);
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async (req, res) => {
  try {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json({ [isbn]: book });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});
  
// Get book details based on author
public_users.get('/author/:author', async (req, res) => {
  try {
    const author = req.params.author;
    const matchingBooks = {};

    Object.keys(books).forEach((isbn) => {
      if (books[isbn].author.toLowerCase() === author.toLowerCase()) {
        matchingBooks[isbn] = books[isbn];
      }
    });

    if (Object.keys(matchingBooks).length === 0) {
      return res.status(404).json({ message: "No books found for this author" });
    }

    return res.status(200).json(matchingBooks);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

// Get all books based on title
public_users.get('/title/:title', async (req, res) => {
  try {
    const title = req.params.title;
    const matchingBooks = {};

    Object.keys(books).forEach((isbn) => {
      if (books[isbn].title.toLowerCase() === title.toLowerCase()) {
        matchingBooks[isbn] = books[isbn];
      }
    });

    if (Object.keys(matchingBooks).length === 0) {
      return res.status(404).json({ message: "No books found with this title" });
    }

    return res.status(200).json(matchingBooks);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

module.exports.general = public_users;
