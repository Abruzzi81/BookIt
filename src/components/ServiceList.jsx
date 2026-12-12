import React from 'react';

export default function ServiceList({ services }) {
  if (services.length === 0) {
    return <p className="empty">Nie znaleziono usług. Spróbuj wpisać inną nazwę.</p>;
  }

  return (
    <ul className="service-list">
      {services.map(service => (
        <li className="service-card" key={service.id}>
          <span className="category">{service.category}</span>
          <h3>{service.name}</h3>
          <p className="place">{service.place} · {service.city}</p>
          <div className="details">
            <strong>{service.price} zł</strong>
            <span>{service.duration} min</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
