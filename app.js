import React, { useState } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");

  const addBook = () => {
    if (!id || !name || !author) return alert("Fill all fields");
    setBooks([...books, { id, name, author }]);
    setId(""); setName(""); setAuthor("");
  };

  const updateBook = () => {
    setBooks(
      books.map((b) =>
        b.id === id ? { ...b, name, author } : b
      )
    );
    setId(""); setName(""); setAuthor("");
  };

  const deleteBook = () => {
    setBooks(books.filter((b) => b.id !== id));
    setId(""); setName(""); setAuthor("");
  };

  const selectBook = (b) => {
    setId(b.id);
    setName(b.name);
    setAuthor(b.author);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Book Management (React)</h2>
      <input
        type="text"
        placeholder="Book ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <input
        type="text"
        placeholder="Book Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <br />
      <button onClick={addBook}>Add</button>
      <button onClick={updateBook}>Update</button>
      <button onClick={deleteBook}>Delete</button>

      <table border="1" cellPadding="5" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Author</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id} onClick={() => selectBook(b)} style={{ cursor: "pointer" }}>
              <td>{b.id}</td>
              <td>{b.name}</td>
              <td>{b.author}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
