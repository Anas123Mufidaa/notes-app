import React, { createContext, useContext, useState, useEffect } from 'react';
import { putAccessToken, getUserLogged, getAccessToken } from '../utils/network-data';

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [userLogged, setUserLogged] = useState(null);
  const [authed, setAuthed] = useState(false);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      const accessToken = getAccessToken();

      if (accessToken) {
        const { error, data } = await getUserLogged();

        if (!error) {
          setUserLogged(data);
          setAuthed(true);
        }
      }

      setInitializing(false);
    }

    checkAuth();
  }, []);

  async function onLoginSuccess(accessToken) {
    putAccessToken(accessToken);

    const { error, data } = await getUserLogged();

    if (!error) {
      setUserLogged(data);
      setAuthed(true);
    }
  }

  function onLogout() {
    putAccessToken('');
    setUserLogged(null);
    setAuthed(false);
  }

  return (
    <AuthContext.Provider
      value={{
        authed,
        userLogged,
        initializing,
        onLoginSuccess,
        onLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  return useContext(AuthContext);
}

export { AuthProvider, useAuth };