import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FaArrowLeft,
  FaTrash,
  FaArchive,
  FaInbox,
} from 'react-icons/fa';

import LoadingIndicator from '../components/LoadingIndicator';
import { useLocale } from '../context/LocaleContext';
import {
  getNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
} from '../utils/network-data';

import { showFormattedDate } from '../utils/index';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useLocale();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNote() {
      setLoading(true);

      const { error, data } = await getNote(id);

      if (!error) {
        setNote(data);
      }

      setLoading(false);
    }

    fetchNote();
  }, [id]);

  const onDeleteHandler = async () => {
    const { error } = await deleteNote(id);

    if (!error) {
      navigate('/');
    }
  };

  const onArchiveHandler = async () => {
    if (note.archived) {
      const { error } = await unarchiveNote(id);

      if (!error) {
        navigate('/archived');
      }
    } else {
      const { error } = await archiveNote(id);

      if (!error) {
        navigate('/');
      }
    }
  };

  if (loading) return <LoadingIndicator />;

  if (!note) {
    return (
      <main>
        <div className="detail-page">
          <p>Catatan tidak ditemukan.</p>

          <button
            className="action"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft />
          </button>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="detail-page">
        <h2 className="detail-page__title">{note.title}</h2>

        <p className="detail-page__createdAt">
          {showFormattedDate(note.createdAt)}
        </p>

        <div className="detail-page__body">
          {note.body}
        </div>
      </section>

      <div className="detail-page__action">
        <button
          className="action"
          onClick={() => navigate(-1)}
          title={t.backButton}
        >
          <FaArrowLeft />
        </button>

        <button
          className="action"
          onClick={onArchiveHandler}
          title={
            note.archived
              ? t.unarchiveButton
              : t.archiveButton
          }
        >
          {note.archived ? (
            <FaInbox />
          ) : (
            <FaArchive />
          )}
        </button>

        <button
          className="action action--danger"
          onClick={onDeleteHandler}
          title={t.deleteButton}
        >
          <FaTrash />
        </button>
      </div>
    </main>
  );
}

export default DetailPage;