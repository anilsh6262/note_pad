import React, { useEffect, useState } from "react";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const response = await fetch("http://localhost:5000/notes");
    const data = await response.json();
    setNotes(data);
  };

  const addNote = async () => {
    const response = await fetch("http://localhost:5000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    if (response.ok) {
      fetchNotes();
      setTitle("");
      setContent("");
    }
  };

  const deleteNote = async (id) => {
    await fetch(`http://localhost:5000/notes/${id}`, { method: "DELETE" });
    fetchNotes();
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Notes App</h1>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: "10px", marginRight: "5px" }}
      />
      <input
        type="text"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ padding: "10px", marginRight: "5px" }}
      />
      <button onClick={addNote} style={{ padding: "10px" }}>Add Note</button>
      
      <ul style={{ listStyle: "none", padding: "0" }}>
        {notes.map((note) => (
          <li key={note._id} style={{ padding: "10px", border: "1px solid #ccc", marginTop: "10px" }}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <button onClick={() => deleteNote(note._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
