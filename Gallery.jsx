import { useEffect, useRef, useState } from "react";
import Icon from "./Icons.jsx";
import { reels, photos } from "../content.js";

/* A video inside a phone frame. Plays (muted) while on screen, pauses when off screen.
   Tap the video to pause/play. The button toggles sound. */
function ReelVideo({ item }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.6 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        src={item.src}
        poster={item.poster}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label={item.alt}
        onClick={toggle}
      />
      <button
        type="button"
        className="reel__sound"
        aria-label={muted ? "Turn sound on" : "Turn sound off"}
        onClick={() => setMuted((m) => !m)}
      >
        {muted ? "Sound off" : "Sound on"}
      </button>
    </>
  );
}

/* Full-screen viewer for a tapped photo. Esc closes, arrow keys move between photos. */
function Lightbox({ items, index, onClose, onMove }) {
  const closeRef = useRef(null);
  const item = items[index];

  useEffect(() => {
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onMove(-1);
      if (e.key === "ArrowRight") onMove(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose, onMove]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={onClose}>
      <button ref={closeRef} type="button" className="lightbox__btn lightbox__close" aria-label="Close" onClick={onClose}>
        <Icon name="close" size={22} />
      </button>
      {items.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox__btn lightbox__prev"
            aria-label="Previous photo"
            onClick={(e) => { e.stopPropagation(); onMove(-1); }}
          >
            <span style={{ transform: "scaleX(-1)", display: "inline-flex" }}><Icon name="arrow" size={22} /></span>
          </button>
          <button
            type="button"
            className="lightbox__btn lightbox__next"
            aria-label="Next photo"
            onClick={(e) => { e.stopPropagation(); onMove(1); }}
          >
            <Icon name="arrow" size={22} />
          </button>
        </>
      )}
      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.alt} />
        <figcaption><span className="sticker">{item.tag}</span></figcaption>
      </figure>
    </div>
  );
}

const tilt = [-2.2, 1.8, -1.2, 2.4, -2, 1.4];

export default function Gallery() {
  const filters = ["All", ...new Set(photos.map((p) => p.tag))];
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);

  const visible = photos.filter((p) => filter === "All" || p.tag === filter);

  const close = () => setOpen(null);
  const move = (dir) => setOpen((i) => (i === null ? i : (i + dir + visible.length) % visible.length));
  // stable callbacks for the lightbox effect
  const closeRef = useRef(close);
  const moveRef = useRef(move);
  closeRef.current = close;
  moveRef.current = move;
  const stableClose = useRef(() => closeRef.current()).current;
  const stableMove = useRef((d) => moveRef.current(d)).current;

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <h2 id="work-title" className="section__title">
          Selected Work
        </h2>

        {/* Part 1: vertical video(s) in phone frames */}
        <h3 className="gallery__label">Reels &amp; Video</h3>
        <div className="video-feature">
          <ul className="reels">
            {reels.map((item) => (
              <li key={item.src} className="reel">
                <div className="phone">
                  <div className="phone__screen">
                    <ReelVideo item={item} />
                  </div>
                </div>
                <p className="reel__tag">{item.tag}</p>
              </li>
            ))}
          </ul>
          <p className="video-feature__note">
            Vertical video, made to fit Reels and Stories. Tap to pause, use the button for sound.
          </p>
        </div>

        {/* Part 2: scrapbook board with filters */}
        <h3 className="gallery__label gallery__label--board">Photos &amp; Creatives</h3>
        <div className="filters" role="group" aria-label="Filter photos">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className="chip"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="board">
          {visible.map((p, i) => (
            <li key={p.src} className="scrap">
              <figure style={{ "--r": `${tilt[photos.indexOf(p) % tilt.length]}deg` }}>
                <button
                  type="button"
                  className="scrap__open"
                  aria-label={`Enlarge photo: ${p.alt}`}
                  onClick={() => setOpen(i)}
                >
                  <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
                </button>
                <figcaption>
                  <span className="sticker">{p.tag}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      {open !== null && visible[open] && (
        <Lightbox items={visible} index={open} onClose={stableClose} onMove={stableMove} />
      )}
    </section>
  );
}
