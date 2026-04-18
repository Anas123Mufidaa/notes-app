import React from 'react';
import NoteItem from './NoteItem';

function NoteList({ notes, emptyMessage = 'Tidak ada catatan.' }) {
  if (notes.length === 0) {
    return (
      <div className="notes-list-empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <ul className="notes-list">
      {notes.map((note, index) => (
        <li key={note.id}>
          <NoteItem note={note} index={index} />
        </li>
      ))}
    </ul>
  );
}

export default NoteList;
