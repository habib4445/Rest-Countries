import { Suspense } from 'react';
import './App.css';
import Countries from './Components/Countries/Countries';

const countriesPromise = fetch(
  'https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population'
).then((res) => res.json());

function App() {
  return (
    <>
      <Suspense fallback={<h2 style={{ textAlign: 'center' }}>Countries Are Loading...</h2>}>
        <Countries countriesPromise={countriesPromise} />
      </Suspense>
    </>
  );
}

export default App;
