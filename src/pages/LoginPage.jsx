import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useInput from '../hooks/useInput';
import { useAuth } from '../context/AuthContext';
import { useLocale } from '../context/LocaleContext';
import { login } from '../utils/network-data';

function LoginPage() {
  const navigate = useNavigate();
  const { t } = useLocale();

  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');

   const { onLoginSuccess } = useAuth();

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    const { error, data } = await login({ email, password });
    if (!error) {
      onLoginSuccess(data.accessToken);
      navigate('/');
    }
  };

  return (
    <main>
      <div className="auth-page">
        <h2 className="auth-page__title">{t.loginTitle}</h2>

        <form className="input-login" onSubmit={onSubmitHandler}>
          <label htmlFor="email">{t.loginEmail}</label>
          <input
            type="email"
            id="email"
            placeholder="contoh@email.com"
            value={email}
            onChange={onEmailChange}
            required
          />

          <label htmlFor="password">{t.loginPassword}</label>
          <input
            type="password"
            id="password"
            placeholder="••••••••"
            value={password}
            onChange={onPasswordChange}
            required
          />

          <button type="submit">{t.loginButton}</button>
        </form>

        <p className="auth-page__link">
          {t.loginNoAccount}{' '}
          <Link to="/register">{t.loginRegisterLink}</Link>
        </p>
      </div>
    </main>
  );
}

export default LoginPage;
