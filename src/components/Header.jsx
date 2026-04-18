import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaSignOutAlt,
  FaHome,
  FaArchive,
} from 'react-icons/fa';
import { BsMoon, BsSun } from 'react-icons/bs';
import { MdLanguage } from 'react-icons/md';

import { useTheme } from '../context/ThemeContext';
import { useLocale } from '../context/LocaleContext';
import { useAuth } from '../context/AuthContext';

function Header() {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale, t } = useLocale();
  const { userLogged, onLogout } = useAuth();

  return (
    <header>
      <h1>
        <Link to="/">{t.appTitle}</Link>
      </h1>

      <nav className="navigation">
        <ul>
          <li>
            <Link to="/">
              <FaHome /> {t.navHome}
            </Link>
          </li>

          <li>
            <Link to="/archived">
              <FaArchive /> {t.navArchive}
            </Link>
          </li>
        </ul>
      </nav>

      {userLogged && (
        <span className="user-name">
          Halo, {userLogged?.name}!
        </span>
      )}

      <button
        className="toggle-locale"
        onClick={toggleLocale}
        title="Ubah Bahasa"
      >
        {locale === 'id' ? 'ID' : 'EN'}
      </button>

      <button
        className="toggle-theme"
        onClick={toggleTheme}
        title="Ubah Tema"
      >
        {theme === 'dark' ? <BsSun /> : <BsMoon />}
      </button>

      {userLogged && (
        <button
          className="button-logout"
          onClick={onLogout}
        >
          <FaSignOutAlt /> {t.logout}
        </button>
      )}
    </header>
  );
}

export default Header;