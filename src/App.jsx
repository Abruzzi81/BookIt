import React, { useState } from 'react';
import ServiceList from './components/ServiceList.jsx';
import { services } from './data/services.js';

export default function App() {
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');

  const filteredServices = services.filter(service =>
    `${service.name} ${service.category} ${service.place} ${service.city}`
      .toLocaleLowerCase('pl').includes(query.toLocaleLowerCase('pl'))
  );

  function search(event) {
    event.preventDefault();
    setQuery(input.trim());
  }

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <a className="logo" href="./">BookIt</a>
          <button className="register" disabled title="Funkcja niedostępna w pierwszym sprincie">Zarejestruj się</button>
        </div>
      </header>
      <main className="container">
        <section className="hero">
          <h1>Co dziś chcesz zarezerwować?</h1>
          <p>Stolik na kolację, wizytę u barbera czy chwilę relaksu?</p>
          <form onSubmit={search}>
            <label htmlFor="search">Usługa lub miejsce</label>
            <div className="search-row">
              <input id="search" value={input} onChange={event => setInput(event.target.value)} placeholder="np. stolik, barber lub masaż" />
              <button className="search-button" type="submit">Szukaj</button>
            </div>
          </form>
        </section>
        <section className="services" aria-labelledby="services-title">
          <h2 id="services-title">{query ? 'Wyniki wyszukiwania' : 'Polecane usługi · Kraków'}</h2>
          <div className="filter-row">
            <span className="city">Kraków</span>
            {query && <button className="reset" onClick={() => { setInput(''); setQuery(''); }}>Pokaż wszystkie</button>}
          </div>
          <ServiceList services={filteredServices} />
        </section>
      </main>
    </>
  );
}
