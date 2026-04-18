# 📋 Catatan Pengerjaan — Personal Notes App V2

## 🚀 Cara Memulai

```bash
# 1. Install semua dependencies (termasuk react-router-dom yang sudah ditambahkan)
npm install

# 2. Jalankan development server
npm run dev
```

---

## 📁 Struktur File yang Sudah Dibuatkan

```
src/
├── utils/
│   ├── network-data.js     ✅ LENGKAP — semua fungsi API sudah ada
│   ├── local-data.js       ✅ (dari starter, bisa diabaikan)
│   └── index.js            ✅ (dari starter, showFormattedDate)
│
├── hooks/
│   └── useInput.js         ✅ LENGKAP — custom hook untuk input
│
├── context/
│   ├── ThemeContext.jsx    ✅ LENGKAP — tema gelap/terang + localStorage
│   ├── LocaleContext.jsx   ✅ LENGKAP — bahasa ID/EN + localStorage
│   └── AuthContext.jsx     ⚠️  PERLU DILENGKAPI (lihat Task 1)
│
├── components/
│   ├── Header.jsx          ⚠️  PERLU DILENGKAPI (lihat Task 4)
│   ├── NoteItem.jsx        ✅ LENGKAP
│   ├── NoteList.jsx        ✅ LENGKAP
│   ├── SearchBar.jsx       ✅ LENGKAP
│   ├── LoadingIndicator.jsx ✅ LENGKAP
│   └── ProtectedRoute.jsx  ⚠️  PERLU DILENGKAPI (lihat Task 2)
│
├── pages/
│   ├── LoginPage.jsx       ⚠️  PERLU DILENGKAPI (lihat Task 5)
│   ├── RegisterPage.jsx    ⚠️  PERLU DILENGKAPI (lihat Task 5)
│   ├── HomePage.jsx        ⚠️  PERLU DILENGKAPI (lihat Task 6)
│   ├── DetailPage.jsx      ⚠️  PERLU DILENGKAPI (lihat Task 7)
│   ├── AddNotePage.jsx     ⚠️  PERLU DILENGKAPI (lihat Task 8)
│   └── ArchivedPage.jsx    ⚠️  PERLU DILENGKAPI (lihat Task 9)
│
├── styles/
│   └── style.css           ✅ LENGKAP — styling semua halaman
│
├── App.jsx                 ⚠️  PERLU DILENGKAPI (lihat Task 3)
└── index.jsx               ✅ LENGKAP
```

---

## ✅ Daftar Task yang Harus Dikerjakan

Kerjakan **secara berurutan** dari atas ke bawah agar bisa ditest bertahap.

---

### 🔴 Task 1 — AuthContext.jsx (PRIORITAS UTAMA)
**File:** `src/context/AuthContext.jsx`

Ini adalah pondasi seluruh aplikasi. Kerjakan ini PERTAMA.

Yang harus kamu tambahkan:

```jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { putAccessToken, getUserLogged, getAccessToken } from '../utils/network-data';

function AuthProvider({ children }) {
  const [authed, setAuthed] = useState(false);
  const [userLogged, setUserLogged] = useState(null);
  const [initializing, setInitializing] = useState(true); // cegah flash redirect

  useEffect(() => {
    // Cek apakah ada token saat pertama kali aplikasi dibuka
    async function checkToken() {
      const token = getAccessToken();
      if (token) {
        const { error, data } = await getUserLogged();
        if (!error) {
          setAuthed(true);
          setUserLogged(data);
        }
      }
      setInitializing(false); // selesai cek, boleh render sekarang
    }
    checkToken();
  }, []);

  const onLoginSuccess = async (accessToken) => {
    putAccessToken(accessToken);
    const { error, data } = await getUserLogged();
    if (!error) {
      setAuthed(true);
      setUserLogged(data);
    }
  };

  const onLogout = () => {
    putAccessToken('');
    setAuthed(false);
    setUserLogged(null);
  };

  return (
    <AuthContext.Provider value={{ authed, userLogged, initializing, onLoginSuccess, onLogout }}>
      {children}
    </AuthContext.Provider>
  );
}
```

---

### 🔴 Task 2 — ProtectedRoute.jsx
**File:** `src/components/ProtectedRoute.jsx`

Uncomment semua kode TODO. Hasilnya:

```jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingIndicator from './LoadingIndicator';

function ProtectedRoute({ children }) {
  const { authed, initializing } = useAuth();

  if (initializing) return <LoadingIndicator />;
  if (!authed) return <Navigate to="/login" />;

  return children;
}
```

**Kenapa ada `initializing`?**
Tanpa itu, saat halaman di-refresh, React belum sempat cek token di localStorage — langsung dianggap belum login dan redirect ke /login, padahal sebetulnya sudah login.

---

### 🔴 Task 3 — App.jsx
**File:** `src/App.jsx`

Tambahkan redirect untuk user yang sudah login agar tidak bisa akses /login dan /register:

```jsx
// Di dalam AppRoutes(), tambahkan useAuth:
const { authed } = useAuth();

// Ubah route login & register:
<Route
  path="/login"
  element={authed ? <Navigate to="/" /> : <LoginPage />}
/>
<Route
  path="/register"
  element={authed ? <Navigate to="/" /> : <RegisterPage />}
/>
```

Jangan lupa import `useAuth` dari `'./context/AuthContext'`.

---

### 🔴 Task 4 — Header.jsx
**File:** `src/components/Header.jsx`

Uncomment bagian TODO. Tambahkan import:

```jsx
import { useAuth } from '../context/AuthContext';

// Di dalam fungsi Header():
const { userLogged, onLogout } = useAuth();
```

Lalu uncomment bagian tampilan nama user dan tombol logout.

---

### 🟡 Task 5 — LoginPage.jsx & RegisterPage.jsx
**File:** `src/pages/LoginPage.jsx` dan `src/pages/RegisterPage.jsx`

Di **LoginPage**, uncomment kode di `onSubmitHandler`:
```jsx
const { onLoginSuccess } = useAuth(); // tambahkan ini di atas

// Di onSubmitHandler:
const { error, data } = await login({ email, password });
if (!error) {
  onLoginSuccess(data.accessToken);
  navigate('/');
}
```

Di **RegisterPage**, uncomment kode di `onSubmitHandler`:
```jsx
// Validasi password
if (password !== confirmPassword) {
  alert('Password tidak cocok!');
  return;
}

const { error } = await register({ name, email, password });
if (!error) {
  navigate('/login');
}
```

---

### 🟡 Task 6 — HomePage.jsx
**File:** `src/pages/HomePage.jsx`

Uncomment fetchNotes() di dalam useEffect:
```jsx
useEffect(() => {
  async function fetchNotes() {
    setLoading(true);
    const { error, data } = await getActiveNotes();
    if (!error) setNotes(data);
    setLoading(false);
  }
  fetchNotes();
}, []);
```

Hapus juga baris `setLoading(false)` yang sementara.

---

### 🟡 Task 7 — DetailPage.jsx
**File:** `src/pages/DetailPage.jsx`

Uncomment 3 bagian TODO:
1. `fetchNote()` di dalam useEffect
2. `onDeleteHandler()` — panggil deleteNote(id)
3. `onArchiveHandler()` — panggil archiveNote atau unarchiveNote

---

### 🟡 Task 8 — AddNotePage.jsx
**File:** `src/pages/AddNotePage.jsx`

Uncomment bagian di `onSubmitHandler`:
```jsx
const { error } = await addNote({ title, body });
if (!error) navigate('/');
```

---

### 🟢 Task 9 — ArchivedPage.jsx (OPSIONAL)
**File:** `src/pages/ArchivedPage.jsx`

Sama seperti HomePage, uncomment `fetchArchivedNotes()` di useEffect.

---

## 🧪 Cara Test Setiap Fitur

| Fitur | Cara Test |
|-------|-----------|
| Registrasi | Buka `/register`, isi form, submit → harus redirect ke /login |
| Login | Buka `/login`, isi email+password, submit → harus masuk ke home |
| Proteksi Route | Buka `/` tanpa login → harus redirect ke /login |
| Daftar Catatan | Setelah login, home harus menampilkan catatan dari API |
| Tambah Catatan | Klik tombol ✏️ di home → isi form → simpan → kembali ke home |
| Detail Catatan | Klik salah satu catatan → tampil detail |
| Hapus Catatan | Di halaman detail, klik tombol 🗑️ |
| Arsip | Di halaman detail, klik tombol 📥 |
| Tema | Klik tombol ☀️/🌙 di header — refresh halaman, tema harus tetap |
| Bahasa | Klik tombol 🇮🇩/🇺🇸 — semua teks harus berubah |
| Logout | Klik tombol logout → harus kembali ke /login |

---

## ⚠️ Hal Penting yang Sering Keliru

1. **Urutan Provider di App.jsx sudah benar** — jangan diubah:
   ```
   ThemeProvider > LocaleProvider > BrowserRouter > AuthProvider
   ```
   AuthProvider harus di dalam BrowserRouter agar bisa pakai `useNavigate`.

2. **`initializing` state itu penting** — tanpa ini, saat refresh halaman
   user akan di-redirect ke /login meski sudah login karena cek token belum selesai.

3. **Semua fungsi di network-data.js sudah return `{ error, data }`**
   — selalu cek `if (!error)` sebelum menggunakan datanya.

4. **useInput hook wajib dipakai** di LoginPage dan RegisterPage
   untuk memenuhi Kriteria Utama 5 (Hooks). Ini sudah diterapkan di kedua file.

5. **API endpoint base:** `https://notes-api.dicoding.dev/v1`
   Dokumentasi lengkap bisa diakses langsung di URL tersebut.

---

## 📊 Checklist Kriteria Penilaian

### Kriteria Utama (Wajib)
- [ ] Kriteria 1: Menggunakan RESTful API (network-data.js)
- [ ] Kriteria 2: Registrasi dan Login pengguna
- [ ] Kriteria 3: Proteksi halaman catatan (ProtectedRoute)
- [ ] Kriteria 4: Fitur ubah tema (ThemeContext + localStorage)
- [ ] Kriteria 5: Menggunakan Hooks (useInput di Login & Register)
- [ ] Kriteria 6: Minimal 2 halaman, daftar + detail + tambah + hapus catatan

### Kriteria Opsional (Bonus Nilai)
- [ ] Opsional 1: Indikasi loading (LoadingIndicator sudah dibuat ✅)
- [ ] Opsional 2: Fitur ubah bahasa (LocaleContext sudah dibuat ✅)
