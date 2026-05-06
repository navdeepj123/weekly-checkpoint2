import { openDB } from './db';

// Retrieves all notes stored in the 'notes' object store in IndexedDB
export async function getNotes() {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    // Start a readonly transaction on the 'notes' store
    const transaction = db.transaction('notes', 'readonly');
    const store = transaction.objectStore('notes');

    // Get all records from the store
    const request = store.getAll();

    request.onsuccess = (event) => resolve(event.target.result);
    request.onerror = (event) => reject(event.target.error);
  });
}