import { useState, useEffect } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [student, setStudent] = useState("");
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("libraryBooks");
    if (data) setBooks(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem("libraryBooks", JSON.stringify(books));
  }, [books]);

  const login = (role) => setUser(role);
  const logout = () => setUser(null);

  const addBook = () => {
    if (!title) return;
    setBooks([...books, { title, issuedTo: null, dueDate: null }]);
    setTitle("");
  };

  const issueBook = (index) => {
    if (!student) return;

    const updated = [...books];
    const due = new Date();
    due.setDate(due.getDate() + 7);

    updated[index].issuedTo = student;
    updated[index].dueDate = due.toDateString();

    setBooks(updated);
    setStudent("");
  };

  const returnBook = (index) => {
    const updated = [...books];
    updated[index].issuedTo = null;
    updated[index].dueDate = null;
    setBooks(updated);
  };

  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h1>📚 Library Login</h1>
        <button onClick={() => login("admin")}>Login as Admin</button>
        <br /><br />
        <button onClick={() => login("librarian")}>
          Login as Librarian
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 Smart Library Management System</h1>

      <button onClick={logout}>Logout</button>

      <hr />

      {}
      {user === "admin" && (
        <>
          <h3>Add Book</h3>
          <input
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button onClick={addBook}>Add</button>
        </>
      )}

      <hr />

      {}
      <h3>Search Book</h3>
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <hr />

      {}
      <h3>Issue Book</h3>
      <input
        placeholder="Student Name"
        value={student}
        onChange={(e) => setStudent(e.target.value)}
      />

      <hr />

      {}
      <h2>Books</h2>

      {filteredBooks.length === 0 && <p>No books found</p>}

      {filteredBooks.map((book, index) => (
        <div
          key={index}
          style={{
            border: "1px solid black",
            padding: "10px",
            margin: "10px 0",
          }}
        >
          <h3>{book.title}</h3>

          {book.issuedTo ? (
            <>
              <p>Issued to: {book.issuedTo}</p>
              <p>Due Date: {book.dueDate}</p>
              <button onClick={() => returnBook(index)}>Return</button>
            </>
          ) : (
            <>
              <p>Available</p>
              <button onClick={() => issueBook(index)}>Issue</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;