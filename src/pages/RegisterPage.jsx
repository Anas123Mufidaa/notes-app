import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useInput from '../hooks/useInput';
import { useLocale } from '../context/LocaleContext';
import { register } from '../utils/network-data';

function RegisterPage() {
  const navigate = useNavigate();
  const { t } = useLocale();

  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [confirmPassword, onConfirmPasswordChange] = useInput('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert('Password tidak cocok!');
      return;
    }

    const { error } = await register({
      name,
      email,
      password,
    });

    if (!error) {
      navigate('/login');
    }
  };

  return (
    <main>
      <div className="auth-page">
        <h2 className="auth-page__title">{t.registerTitle}</h2>

        <form className="input-register" onSubmit={onSubmitHandler}>
          <label htmlFor="name">{t.registerName}</label>
          <input
            type="text"
            id="name"
            placeholder="Nama lengkap"
            value={name}
            onChange={onNameChange}
            required
          />

          <label htmlFor="email">{t.registerEmail}</label>
          <input
            type="email"
            id="email"
            placeholder="contoh@email.com"
            value={email}
            onChange={onEmailChange}
            required
          />

          <label htmlFor="password">{t.registerPassword}</label>
          <input
            type="password"
            id="password"
            placeholder="Min. 8 karakter"
            value={password}
            onChange={onPasswordChange}
            required
          />

          <label htmlFor="confirmPassword">{t.registerConfirmPassword}</label>
          <input
            type="password"
            id="confirmPassword"
            placeholder="Ulangi password"
            value={confirmPassword}
            onChange={onConfirmPasswordChange}
            required
          />

          <button type="submit">{t.registerButton}</button>
        </form>

        <p className="auth-page__link">
          {t.registerHaveAccount}{' '}
          <Link to="/login">{t.registerLoginLink}</Link>
        </p>
      </div>
    </main>
  );
}

export default RegisterPage;