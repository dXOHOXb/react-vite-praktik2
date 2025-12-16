import React from 'react';

// 1. Buat component ProductCard yang menerima props: name, price, isAvailable
const ProductCard = ({ name, price, isAvailable }) => {
  // Fungsi untuk memformat harga
  const formatPrice = (value) => {
    // Format harga menjadi Rp 1.000.000
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  // 3. Gunakan Fragment untuk struktur
  return (
    <>
      <div className={`product-card ${!isAvailable ? 'sold-out' : ''}`}>
        <h3>{name}</h3>
        
        {isAvailable ? (
         <p className="price">{formatPrice(price)}</p>
        ) : (
         <p className="out-of-stock">Stok Habis</p>
        )}
      </div>
    </>
  );
};

export default ProductCard;