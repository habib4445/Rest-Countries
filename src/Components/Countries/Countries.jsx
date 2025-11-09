import React, { use } from 'react';

const Countries = ({ countriesPromise }) => {
  const countries = use(countriesPromise);

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>ভ্রমণের দেশসমূহ</h1>

      {countries.map((country) => (
        <div
          key={country.name.common}
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '15px',
            border: '1px solid #ddd',
            padding: '10px',
            borderRadius: '10px',
            backgroundColor: '#f9f9f9',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          }}
        >
          {/* 🏳️ Flag on the left */}
          <img
            src={country.flags.png}
            alt={country.name.common}
            style={{
              width: '80px',       // ✅ Flag bigger
              height: 'auto',
              marginRight: '20px',
              borderRadius: '6px',
            }}
          />

          {/* 🏠 Country info on the right */}
          <div>
            <h2 style={{ margin: '0', fontSize: '22px', color: '#222' }}>
              {country.name.common}
            </h2>
            <p style={{ margin: '5px 0', color: '#666' }}>
              রাজধানী: {country.capital?.[0] || 'নাই'}
            </p>
            <p style={{ margin: '0', color: '#666' }}>অঞ্চল: {country.region}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Countries;
