import Icon from "./Icons.jsx";
import { business } from "../content.js";

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__inner">
        <h2 id="contact-title" className="section__title">
          Let&rsquo;s Create Something for Your Brand.
        </h2>
        <p className="contact__text">
          Have a product or campaign in mind? Get in touch with Growth Engine.
        </p>

        <dl className="contact__details">
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd>
              <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer">
                {business.instagramHandle}
              </a>
            </dd>
          </div>
        </dl>

        <div className="contact__actions">
          <a className="btn btn--primary" href={`mailto:${business.email}`}>
            <Icon name="mail" size={18} /> Send an Email
          </a>
          <a
            className="btn btn--ghost"
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="instagram" size={18} /> Visit Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
