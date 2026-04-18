import React from 'react';
import { Link } from 'react-router-dom';
import { showFormattedDate } from '../utils/index';

const ACCENT_COLORS = [
  '#BB86FC', '#03DAC6', '#CF6679', '#F39C12',
  '#3498DB', '#2ECC71', '#E74C3C', '#9B59B6',
];

function NoteItem({ note, index = 0 }) {
  const accentColor = ACCENT_COLORS[index % ACCENT_COLORS.length];

  return (
    <Link to={`/notes/${note.id}`} className="note-item__link">
      <article className="note-item" style={{ borderTopColor: accentColor }}>
        <h3 className="note-item__title">{note.title}</h3>
        <p className="note-item__createdAt">{showFormattedDate(note.createdAt)}</p>
        <p className="note-item__body">{note.body}</p>
      </article>
    </Link>
  );
}

export default NoteItem;
