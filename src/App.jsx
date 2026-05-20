import { useState } from "react";
import "./App.css";

const COLORS = ["#fff9c4","#c8e6c9","#bbdefb","#f8bbd0","#e1bee7","#ffe0b2"];

export default function App() {
  const [notes,  setNotes]  = useState([
    { id:1, text:"Welcome to Notes App! 🎉", color:COLORS[0] },
    { id:2, text:"Click + to add a new note.", color:COLORS[1] },
  ]);
  const [search, setSearch] = useState("");
  const [input,  setInput]  = useState("");

  const addNote = () => {
    if (!input.trim()) return;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    setNotes([{ id:Date.now(), text:input.trim(), color }, ...notes]);
    setInput("");
  };

  const deleteNote = id => setNotes(notes.filter(n => n.id !== id));
  const filtered = notes.filter(n => n.text.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="app">
      <div className="notes-wrapper">
        <h1>📒 Notes App</h1>

        <div className="search-box">
          <span>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search notes..." />
          {search && <button className="clear-search" onClick={() => setSearch("")}>✕</button>}
        </div>

        <div className="add-area">
          <textarea value={input} onChange={e => setInput(e.target.value)}
            placeholder="Write a new note..." rows={3} />
          <button className="add-btn" onClick={addNote}>+ Add Note</button>
        </div>

        <div className="notes-stats">
          <span>{notes.length} note{notes.length !== 1 ? "s" : ""}</span>
          {search && <span className="filter-info"> · {filtered.length} match(es) for "{search}"</span>}
        </div>

        {filtered.length === 0 && (
          <div className="empty">
            <div style={{fontSize:"3rem"}}>🔍</div>
            <p>No notes found for "{search}"</p>
          </div>
        )}

        <div className="notes-grid">
          {filtered.map(note => (
            <div key={note.id} className="note-card" style={{ background:note.color }}>
              <p>{note.text}</p>
              <button className="del-btn" onClick={() => deleteNote(note.id)}>🗑️</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}