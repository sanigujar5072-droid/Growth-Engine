import Icon from "./Icons.jsx";
import { services } from "../content.js";

export default function Services() {
  return (
    <section id="services" className="section section--alt" aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title" className="section__title">
          What We Do
        </h2>
        <ul className="services__grid">
          {services.map((s) => (
            <li key={s.name} className="card service">
              <span className="service__icon">
                <Icon name={s.icon} />
              </span>
              <h3 className="service__name">{s.name}</h3>
              <p className="service__text">{s.description}</p>
              {s.note && <p className="service__note">{s.note}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
