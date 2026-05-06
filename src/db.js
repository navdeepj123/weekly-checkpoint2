// Opens (or creates) the NotesDB database with an object store called 'notes'
export function openDB() {
  return new Promise((resolve, reject) => {
    // Open IndexedDB database named 'NotesDB' version 1
    const request = indexedDB.open('NotesDB', 1);

    // Create the 'notes' object store if it doesn't exist
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('notes')) {
        db.createObjectStore('notes', { keyPath: 'id', autoIncrement: true });
      }
    };

    // Successfully opened
    request.onsuccess = (event) => resolve(event.target.result);

    // Failed to open
    request.onerror = (event) => reject(event.target.error);
  });
}