import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import LoadingIndicator from '../components/LoadingIndicator';
import { useLocale } from '../context/LocaleContext';
import { getActiveNotes } from '../utils/network-data';

function HomePage() {
  const { t } = useLocale();

  const [notes, setNotes] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNotes() {
      setLoading(true);

      const { error, data } = await getActiveNotes();

      if (!error) {
        setNotes(data);
      }

      setLoading(false);
    }

    fetchNotes();
  }, []);

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  if (loading) return <LoadingIndicator />;

  return (
    <main>
      <SearchBar
        keyword={keyword}
        onKeywordChange={setKeyword}
        placeholder={t.searchPlaceholder}
      />

      <NoteList
        notes={filteredNotes}
        emptyMessage={t.notesEmpty}
      />

      <div className="homepage__action">
        <Link
          to="/notes/new"
          className="action"
          title="Tambah Catatan"
        >
          <FaPlus />
        </Link>
      </div>
    </main>
  );
}

export default HomePage;