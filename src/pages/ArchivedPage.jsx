import React, { useState, useEffect } from 'react';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import LoadingIndicator from '../components/LoadingIndicator';
import { useLocale } from '../context/LocaleContext';
import { getArchivedNotes } from '../utils/network-data';

function ArchivedPage() {
  const { t } = useLocale();

  const [notes, setNotes] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArchivedNotes() {
      setLoading(true);
      const { error, data } = await getArchivedNotes();
      if (!error) setNotes(data);
      setLoading(false);
    }
    fetchArchivedNotes();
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
        emptyMessage={t.archivedEmpty}
      />
    </main>
  );
}

export default ArchivedPage;
