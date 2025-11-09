import React, { use } from 'react';

const Countries = ({ countriesPromise }) => {
  const countries = use(countriesPromise);

  return (
    <div style={{ padding: '20px' }} >
      <h1 style={{ textAlign: 'center', color: '#333' }}>Rest Countries:{countries.length}</h1>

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
            backgroundColor: 'green',
            
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          }}
        >
        
          <img
            src={country.flags.png}
            alt={country.name.common}
            style={{
              width: '80px',      
              height: 'auto',
              marginRight: '20px',
              borderRadius: '6px',
            }}
          />

          {/* 🏠 Country info on the right */}
          <div style={{textAlign:'left'}}>
            <h2 style={{ margin: '0', fontSize: '22px', color: 'white' }}>
              {country.name.common}
            </h2>
            <p style={{ margin: '5px 0', color: 'white' }}>
              City: {country.capital?.[0] || 'নাই'}
            </p>
            <p style={{ margin: '5px 0', color: 'white' }}>
              Independent: {country.independent ? 'Free' : 'Not Free'}
            </p>
            <p style={{ margin: '5px 0', color: 'white' }}>
              Population: {country.population}
            </p>
            <p style={{ margin: '5px 0', color: 'white' }}>
              Region: {country.region}
            </p>
            <p style={{ margin: '5px 0', color: 'white', }}>
              Official: {country.name.official}
            </p>
            <p style={{ margin: '0', color: 'white' }}>Continent: {country.region}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Countries;
