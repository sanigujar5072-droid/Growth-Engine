import { heroPhotos } from "../content.js";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">AI Product Photography · Ad Creatives · Video Ads</p>
          <h1 className="hero__title">
            From Product to <span>Performance Creative.</span>
          </h1>
          <p className="hero__text">
            We create AI-powered product visuals, advertising creatives and video ads that help
            brands present their products professionally.
          </p>
          <div className="hero__actions">
            <a href="#work" className="btn btn--primary">
              View Our Work
            </a>
            <a href="#contact" className="btn btn--ghost">
              Contact Us
            </a>
          </div>
        </div>

        <div className="hero__stack" aria-hidden="true">
          {heroPhotos.map((src, i) => (
            <div key={src} className={`hero__card hero__card--${i + 1}`}>
              <img src={src} alt="" decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
