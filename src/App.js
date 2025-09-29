import './App.css';
import { useState, useEffect } from "react";
import BookShelf from "./BookShelf";

function App() {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState({ month: "", year: "" });

  useEffect(() => {
    const fetchBooks = async () => {
      const res = await fetch("http://localhost:5000/api/books");
      const data = await res.json();
      setBooks(data);
    };
    fetchBooks();
  }, []);

  const addBook = async (newBook) => {
    const res = await fetch("http://localhost:5000/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBook),
    });
    const data = await res.json();
    setBooks([...books, data]);
  };

  const updateBook = async (updatedBook) => {
    const res = await fetch(`http://localhost:5000/api/books/${updatedBook.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedBook),
    });
    const data = await res.json();
    setBooks(books.map((b) => (b.id === data.id ? data : b)));
  };

  const deleteBook = async (id) => {
    await fetch(`http://localhost:5000/api/books/${id}`, {
      method: "DELETE" });
    setBooks(books.filter((b) => b.id !== id)); // pakai id dari SQLite
  };

  const handleFilterChange = ({ month, year }) => {
    setFilter({ month, year });
  };

  return (
    <div className="app">
      <BookShelf 
        books={books} 
        onAdd={addBook} 
        onDelete={deleteBook} 
        onUpdate={updateBook}
        filter={filter}
        onFilterChange={handleFilterChange} 
      />
    </div>
  );
}

export default App;
