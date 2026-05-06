import { openDB } from './db';

// Adds a new note object to the 'notes' object store in IndexedDB
export async function addNote(noteText) {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    // Start a readwrite transaction on the 'notes' store
    const transaction = db.transaction('notes', 'readwrite');
    const store = transaction.objectStore('notes');

    // Add the note with text and timestamp
    const request = store.add({
      text: noteText,
      createdAt: new Date().toISOString()
    });

    request.onsuccess = () => resolve('Note added successfully');
    request.onerror = (event) => reject(event.target.error);
  });
}