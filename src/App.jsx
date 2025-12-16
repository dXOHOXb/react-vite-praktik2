import React, { useState } from 'react';
import './App.css';
import UserProfile from './components/UserProfile.jsx';
import ProductCard from './components/ProductCard.jsx';
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const userData = {
    name: "Sarah Johnson",
    email: "sarah@example.com",
    avatar: "/vite.svg",
    joinDate: "2023-01-15"
  };

  const products = [
    { id: 1, name: "Laptop Gaming", price: 15000000, isAvailable: true },
    { id: 2, name: "Keyboard Mekanik", price: 1200000, isAvailable: true },
    { id: 3, name: "Mouse Wireless", price: 350000, isAvailable: false },
  ];

  // Data dinamis
  const student = {
    name: "Ahmad Rizki",
    nim: "12345678",
    major: "Teknik Informatika"
  };

  const courses = ["Pemrograman React", "Algoritma", "Basis Data"];

  // Function untuk menampilkan data
  const getCurrentTime = () => {
    return new Date().toLocaleTimeString();
  };


  return (
    <div className="App">
      <h1>Demo JSX dan Rendering</h1>

      {/* Toggle login state */}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>

      {/* Component dengan conditional rendering */}
      <UserProfile user={userData} isLoggedIn={isLoggedIn} />

      {/* Dynamic styling */}
      <div style={{
        padding: '20px',
        margin: '10px 0',
        backgroundColor: isLoggedIn ? '#d4edda' : '#f8d7da',
        border: `2px solid ${isLoggedIn ? '#3c6e6b' : '#f5c6cb'}`,
        borderRadius: '5px'
      }}>
        Status: {isLoggedIn ? '✅ Berhasil login' : '❌ Belum login'}
      </div>


      {/* ... toggle login dan UserProfile ... */}

      <h2>Daftar Produk</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {products.map(product => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            isAvailable={product.isAvailable}
          />
        ))}
      </div>



      {/* Data statis */}
      <h1>Belajar JSX di React</h1>

      {/* Menampilkan data dinamis */}
      <div className="student-info">
        <h2>Informasi Mahasiswa</h2>
        <p>Nama: {student.name}</p>
        <p>NIM: {student.nim}</p>
        <p>Jurusan: {student.major}</p>
      </div>

      {/* Menampilkan array */}
      <div className="courses">
        <h3>Mata Kuliah:</h3>
        <ul>
          {courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>
      </div>

      {/* Menampilkan function result */}
      <div className="time">
        <p>Waktu saat ini: {getCurrentTime()}</p>
      </div>

      {/* Conditional rendering */}
      <div className="status">
        <p>Status: {student.nim ? "Terdaftar" : "Belum terdaftar"}</p>
      </div>


    </div>

  );
}

export default App;