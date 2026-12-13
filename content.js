// ---------------------------------------------------------------------------
// All website text and links live here, so you can edit them in one place.
// ---------------------------------------------------------------------------

export const business = {
  name: "Growth Engine",
  tagline: "AI-Powered Creative Solutions",
  email: "growthengine.contact@gmail.com",
  instagramHandle: "@growth__engine",
  instagramUrl: "https://www.instagram.com/growth__engine/",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// ---------------------------------------------------------------------------
// BRANDS (logos only). Order here = order on the site.
// To add a brand: put its logo in public/ and add a line below.
// `name` is only used as hidden alt text for screen readers, it is not shown.
// ---------------------------------------------------------------------------
export const brands = [
  { name: "Jumkey", logo: "jumkey.webp", url: "https://jumkey.com/" },
  { name: "Vajra Accessories", logo: "vajra.webp", url: "https://vajraaccessories.in/" },
  { name: "Tengin", logo: "tengin.webp", url: "https://tengin.in/", boost: true },
  { name: "Crenny Delights", logo: "crenny.webp", url: "https://www.crennydelights.com/" },
  { name: "Rudrax Design Studio & Institute", logo: "rudrax.webp", url: "https://rudraxdesign.in/" },
];

// ---------------------------------------------------------------------------
// GALLERY
//
// 1) `reels`  -> vertical VIDEOS shown inside phone frames.
//      { src, poster, tag, alt }
// 2) `photos` -> photos shown on the scrapbook board. Tap to enlarge.
//      { src, alt, tag }   The tag also creates the filter buttons.
// 3) `heroPhotos` -> the 3 photos stacked in the hero section.
//
// To add more: copy your file into public/ and add a line.
// Use relative paths like "my-file.webp" (no leading slash).
// Tips: photos as WebP/JPG under ~300 KB, videos as vertical MP4 under ~8 MB.
// Brand names are intentionally not shown in the gallery.
// ---------------------------------------------------------------------------
export const reels = [
  {
    src: "showcase.mp4",
    poster: "showcase-poster.jpg",
    tag: "Product Showcase Video",
    alt: "Vertical product showcase video",
  },
];

export const photos = [
  { src: "perfume.webp", tag: "Product Shot", alt: "Perfume bottle on a rock at sunset with saffron and citrus" },
  { src: "rakhi-1.webp", tag: "Ad Creative", alt: "Festive Rakhi ad creative" },
  { src: "jewel-5.webp", tag: "Product Shot", alt: "Pendant necklace with black drops worn in a courtyard" },
  { src: "hamper.webp", tag: "Ad Creative", alt: "Festive gift hamper ad creative" },
  { src: "jewel-1.webp", tag: "Product Shot", alt: "Turquoise bead necklace worn on a cream kurta" },
  { src: "rakhi-2.webp", tag: "Ad Creative", alt: "Festive Rakhi ad creative, second version" },
];

export const heroPhotos = [
  "perfume.webp",
  "rakhi-1.webp",
  "jewel-5.webp",
];

export const services = [
  {
    icon: "camera",
    name: "AI Product Photography",
    description:
      "Professional-looking product images created using AI, designed to present products clearly and attractively.",
  },
  {
    icon: "image",
    name: "AI Ad Creatives",
    description:
      "Creative advertising visuals and static posts for brands and digital marketing campaigns.",
  },
  {
    icon: "video",
    name: "AI Video Ads",
    description: "Cinematic AI-powered video advertisements for product promotion.",
  },
  {
    icon: "person",
    name: "AI UGC-Style Video Ads",
    description: "AI-generated UGC-style advertising videos.",
    note: "These are AI-generated videos, not real human UGC.",
  },
];

export const steps = [
  {
    title: "Share Your Product",
    description: "Tell us about your product and creative requirements.",
  },
  {
    title: "Creative Production",
    description: "We create the required visuals or video ads.",
  },
  {
    title: "Receive Your Content",
    description: "Get your final creative files.",
  },
];
