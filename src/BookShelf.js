import { useState, useEffect } from "react";
import BookForm from "./components/BookForm";

function Header() {
  return (
    <header className="header">
      <h1>MINDSHELF</h1>
    </header>
  );
}

function Dashboard({ books, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [month, setMonth] = useState("");
  const [filteredBooks, setFilteredBooks] = useState(books);

  const totalBooks = books.length;

  const handleFilterChange = () => {
    if (month === "") {
      setFilteredBooks(books);
    } else {
      const filtered = books.filter(
        (b) => new Date(b.endDate).getMonth() === parseInt(month)
      );
      setFilteredBooks(filtered);
    }
  };

   useEffect(() => {
    handleFilterChange();
  }, [books, month]);

  return (
    <div className="dashboard">
      <div className="card">
        <h2>{totalBooks}</h2>
        <p>Total Books Read</p>
      </div>

      <div className="actions">
        <div className="filter">
            <select value={month} onChange={(e) => setMonth(e.target.value)}>
            <option value="">Month</option>
            <option value="0">January</option>
            <option value="1">February</option>
            <option value="2">March</option>
            <option value="3">April</option>
            <option value="4">May</option>
            <option value="5">June</option>
            <option value="6">July</option>
            <option value="7">August</option>
            <option value="8">September</option>
            <option value="9">October</option>
            <option value="10">November</option>
            <option value="11">December</option>
            </select>

            <button onClick={handleFilterChange}>Filter</button>
        </div>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
            ➕ ADD
        </button>
      </div>

        {showForm && <BookForm onAdd={onAdd} onClose={() => setShowForm(false)} />}

        <BookTable
            books={filteredBooks}
            onDelete={onDelete}
            onUpdate={onUpdate}
        />
    </div>
  );
}

function BookTable({ books, onDelete, onUpdate }) {
  const [selectedBook, setSelectedBook] = useState(null);
  const [editingBook, setEditingBook] = useState(null);
  
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Book Title</th>
            <th>Author</th>
            <th>Start Date</th>
            <th>Finish Date</th>
            <th>More Action</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? (
            books.map((book, index) => (
              <tr key={book.id}>
                <td>{index + 1}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.startDate}</td>
                <td>{book.endDate}</td>
                <td>
                  <button
                    className="detail-btn"
                    onClick={() => setSelectedBook(book)}
                  >
                    Detail
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() => setEditingBook(book)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete(book.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No books has been read yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {selectedBook && (
        <div className="modal-detail">
          <div className="modal-content">
            <h3>{selectedBook.title}</h3>
            <p><strong>Author:</strong> {selectedBook.author}</p>
            <p><strong>Summary:</strong> {selectedBook.summary}</p>
            <p><strong>Insight:</strong> {selectedBook.insight}</p>
            <button onClick={() => setSelectedBook(null)}>Close</button>
          </div>
        </div>
      )}

      {editingBook && (
        <BookForm
          mode="edit"
          initialData={editingBook}
          onUpdate={onUpdate}
          onClose={() => setEditingBook(null)}
        />
      )}
    </div>
  );
}

function BookShelf({ books, onAdd, onUpdate, onDelete }) {
  return (
    <div>
      <Header />
      <Dashboard books={books} onAdd={onAdd} onUpdate={onUpdate} onDelete={onDelete} />
    </div>
  );
}

export default BookShelf;
