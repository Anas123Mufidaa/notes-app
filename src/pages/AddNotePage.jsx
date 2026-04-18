import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTimes, FaCheck } from 'react-icons/fa';

import { useLocale } from '../context/LocaleContext';
import { addNote } from '../utils/network-data';

const TITLE_LIMIT = 50;

function AddNotePage() {
  const navigate = useNavigate();
  const { t } = useLocale();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    const { error } = await addNote({ title, body });

    if (!error) {
      navigate('/');
    }
  };

  const onTitleChange = (event) => {
    if (event.target.value.length <= TITLE_LIMIT) {
      setTitle(event.target.value);
    }
  };

  return (
    <main>
      <form onSubmit={onSubmitHandler}>
        <section className="add-new-page__input">
          <div className="add-new-page__input__title-wrapper">
            <input
              className="add-new-page__input__title"
              type="text"
              placeholder={t.addTitle}
              value={title}
              onChange={onTitleChange}
              required
            />

            <span className="add-new-page__input__title-limit">
              {title.length}/{TITLE_LIMIT}
            </span>
          </div>

          <textarea
            className="add-new-page__input__body"
            placeholder={t.addBody}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
        </section>

        <div className="add-new-page__action">
          <button
            type="button"
            className="action"
            onClick={() => navigate(-1)}
            title={t.backButton}
          >
            <FaTimes />
          </button>

          <button
            type="submit"
            className="action action--save"
            title={t.addButton}
          >
            <FaCheck />
          </button>
        </div>
      </form>
    </main>
  );
}

export default AddNotePage;