import React, { createContext, useContext, useState } from 'react';

const LocaleContext = createContext();

const locales = {
  id: {
    // Header
    appTitle: 'Catatan Pribadi',
    logout: 'Keluar',
    // Navigasi
    navHome: 'Aktif',
    navArchive: 'Arsip',
    navAdd: 'Tambah',
    // Halaman Login
    loginTitle: 'Masuk',
    loginEmail: 'Email',
    loginPassword: 'Kata Sandi',
    loginButton: 'Masuk',
    loginNoAccount: 'Belum punya akun?',
    loginRegisterLink: 'Daftar di sini',
    // Halaman Register
    registerTitle: 'Daftar',
    registerName: 'Nama',
    registerEmail: 'Email',
    registerPassword: 'Kata Sandi',
    registerConfirmPassword: 'Konfirmasi Kata Sandi',
    registerButton: 'Daftar',
    registerHaveAccount: 'Sudah punya akun?',
    registerLoginLink: 'Masuk di sini',
    // Halaman Catatan
    searchPlaceholder: 'Cari catatan...',
    notesEmpty: 'Tidak ada catatan.',
    archivedEmpty: 'Tidak ada catatan terarsip.',
    // Halaman Detail
    deleteButton: 'Hapus',
    archiveButton: 'Arsipkan',
    unarchiveButton: 'Batalkan Arsip',
    backButton: 'Kembali',
    // Halaman Tambah
    addTitle: 'Judul',
    addBody: 'Isi catatan...',
    addButton: 'Simpan',
    // Loading
    loading: 'Memuat...',
  },
  en: {
    // Header
    appTitle: 'Personal Notes',
    logout: 'Logout',
    // Navigasi
    navHome: 'Active',
    navArchive: 'Archive',
    navAdd: 'Add',
    // Halaman Login
    loginTitle: 'Login',
    loginEmail: 'Email',
    loginPassword: 'Password',
    loginButton: 'Login',
    loginNoAccount: "Don't have an account?",
    loginRegisterLink: 'Register here',
    // Halaman Register
    registerTitle: 'Register',
    registerName: 'Name',
    registerEmail: 'Email',
    registerPassword: 'Password',
    registerConfirmPassword: 'Confirm Password',
    registerButton: 'Register',
    registerHaveAccount: 'Already have an account?',
    registerLoginLink: 'Login here',
    // Halaman Catatan
    searchPlaceholder: 'Search notes...',
    notesEmpty: 'No notes found.',
    archivedEmpty: 'No archived notes.',
    // Halaman Detail
    deleteButton: 'Delete',
    archiveButton: 'Archive',
    unarchiveButton: 'Unarchive',
    backButton: 'Back',
    // Halaman Tambah
    addTitle: 'Title',
    addBody: 'Note content...',
    addButton: 'Save',
    // Loading
    loading: 'Loading...',
  },
};

function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(
    localStorage.getItem('locale') || 'id'
  );

  const toggleLocale = () => {
    const newLocale = locale === 'id' ? 'en' : 'id';
    setLocale(newLocale);
    localStorage.setItem('locale', newLocale);
  };

  return (
    <LocaleContext.Provider value={{ locale, toggleLocale, t: locales[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
}

function useLocale() {
  return useContext(LocaleContext);
}

export { LocaleProvider, useLocale };
