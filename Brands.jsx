import { brands } from "../content.js";

// Logo-only strip. Each logo opens the brand's official website in a new tab.
export default function Brands() {
  return (
    <section id="brands" className="brands" aria-labelledby="brands-title">
      <div className="container">
        <h2 id="brands-title" className="brands__title">
          Brands We&rsquo;ve Worked With
        </h2>
        <ul className="brands__list">
          {brands.map((brand) => (
            <li key={brand.name}>
              <a
                className="logo-tile"
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${brand.name} website (opens in a new tab)`}
              >
                <img
                  className={brand.boost ? "logo-tile__img--boost" : undefined}
                  src={brand.logo}
                  alt=""
                  decoding="async"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
