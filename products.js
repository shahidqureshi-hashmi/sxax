// ===== Sher Watches — product catalogue =====
// PKR pricing. Edit freely — this is the single source of truth for products.
const PRODUCTS = [
  { id:"sh-01", name:"Sher Sultan",   tag:"Chronograph", price:24999, gold:"#c6952c", desc:"Gold-tone steel, day-date, sapphire crystal." },
  { id:"sh-02", name:"Sher Noor",     tag:"Dress",        price:18500, gold:"#e3c36b", desc:"Slim case, cream dial, genuine leather strap." },
  { id:"sh-03", name:"Sher Shikari",  tag:"Field",        price:21999, gold:"#8c8c8c", desc:"Rugged steel case, luminous hands, 100m WR." },
  { id:"sh-04", name:"Sher Malika",   tag:"Ladies",       price:19999, gold:"#e3c36b", desc:"Mother-of-pearl dial, mesh bracelet." },
  { id:"sh-05", name:"Sher Toofan",   tag:"Diver",        price:27999, gold:"#4f8fc6", desc:"Unidirectional bezel, 200m WR, rubber strap." },
  { id:"sh-06", name:"Sher Rehnuma",  tag:"Automatic",     price:34999, gold:"#c6952c", desc:"Self-winding movement, exhibition case-back." },
  { id:"sh-07", name:"Sher Aftab",    tag:"Classic",       price:16999, gold:"#c9a86a", desc:"Minimalist dial, stainless mesh, everyday wear." },
  { id:"sh-08", name:"Sher Junoon",   tag:"Sport",         price:22499, gold:"#6b8c6b", desc:"Silicone strap, stopwatch function, shock resist." },
];

// Simple, elegant watch-face SVG generator — no external images needed.
function watchSVG(accent){
  return `
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="42" stroke="${accent}" stroke-width="2.5" fill="#100d0b"/>
    <circle cx="60" cy="60" r="34" stroke="${accent}" stroke-opacity="0.5" stroke-width="1"/>
    <g stroke="${accent}" stroke-width="1.4">
      <line x1="60" y1="22" x2="60" y2="28"/>
      <line x1="60" y1="92" x2="60" y2="98"/>
      <line x1="22" y1="60" x2="28" y2="60"/>
      <line x1="92" y1="60" x2="98" y2="60"/>
    </g>
    <line x1="60" y1="60" x2="60" y2="36" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="60" y1="60" x2="78" y2="60" stroke="${accent}" stroke-width="2" stroke-linecap="round"/>
    <circle cx="60" cy="60" r="3" fill="${accent}"/>
    <rect x="48" y="8" width="24" height="14" rx="2" stroke="${accent}" stroke-width="2"/>
    <rect x="48" y="98" width="24" height="14" rx="2" stroke="${accent}" stroke-width="2"/>
  </svg>`;
}

// Lion crest — the brand's signature mark.
function lionCrest(size=40, accent="#c6952c"){
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="30" stroke="${accent}" stroke-width="1.3" stroke-opacity="0.55"/>
    <path d="M32 12c-2.5 0-4 2-4 4.3 0 1.6.7 2.7 1.7 3.6-3.6.6-6.7 2.9-8.4 6.1-1.1-.6-2.4-.9-3.8-.7-2.7.4-4.7 2.8-4.5 5.5.1 1.6.9 3 2.1 3.9-1.2 1.7-1.9 3.8-1.9 6 0 5.9 5.4 10.7 12 10.9v3.6c0 .8.6 1.4 1.4 1.4h11.6c.8 0 1.4-.6 1.4-1.4v-3.6c6.6-.2 12-5 12-10.9 0-2.2-.7-4.3-1.9-6 1.2-.9 2-2.3 2.1-3.9.2-2.7-1.8-5.1-4.5-5.5-1.4-.2-2.7.1-3.8.7-1.7-3.2-4.8-5.5-8.4-6.1 1-.9 1.7-2 1.7-3.6 0-2.3-1.5-4.3-4-4.3z"
      stroke="${accent}" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="26.5" cy="30" r="1.6" fill="${accent}"/>
    <circle cx="37.5" cy="30" r="1.6" fill="${accent}"/>
    <path d="M27 37c1.6 1.6 3.4 1.6 5 0" stroke="${accent}" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`;
}

function formatPKR(n){
  return "Rs " + n.toLocaleString("en-PK");
}
