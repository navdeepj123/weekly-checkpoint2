import { useState, useEffect } from 'react'
import { addNote } from './AddNote'
import { getNotes } from './GetNotes'

function App() {
  // State for the input text and list of notes
  const [noteText, setNoteText] = useState('')
  const [notes, setNotes] = useState([])

  // Load all notes from IndexedDB when the app first loads
  useEffect(() => {
    loadNotes()
  }, [])

  // Fetch all notes from IndexedDB and update state
  const loadNotes = async () => {
    const allNotes = await getNotes()
    setNotes(allNotes)
  }

  // Handle adding a new note
  const handleAddNote = async () => {
    if (noteText.trim() === '') return
    await addNote(noteText)
    setNoteText('')  // Clear the input
    loadNotes()      // Refresh the list
  }

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', textAlign: 'center' }}>
      <h1>Offline Notes App</h1>

      {/* Input field for new note */}
      <textarea
        rows="3"
        style={{ width: '100%', padding: '10px', fontSize: '16px' }}
        placeholder="Type your note here..."
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
      />

      <br /><br />

      {/* Button to add note */}
      <button
        onClick={handleAddNote}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        Add Note
      </button>

      <hr />

      <h2>All Notes</h2>

      {/* Display all notes */}
      {notes.length === 0 ? (
        <p>No notes yet. Add one above!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {notes.map((note) => (
            <li key={note.id} style={{
              background: '#f0f0f0',
              margin: '10px 0',
              padding: '10px',
              borderRadius: '8px',
              textAlign: 'left'
            }}>
              <strong>#{note.id}</strong> — {note.text}
              <br />
              <small>{note.createdAt}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App