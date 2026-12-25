// Microsoft Clarity: heatmaps, session recordings and time on site.
// The project ID comes from clarity.microsoft.com (Settings > Overview).
// Set it as VITE_CLARITY_ID in Vercel, or paste it below. Empty = Clarity stays off.
const CLARITY_ID = import.meta.env.VITE_CLARITY_ID || "";

export function loadClarity() {
  if (!CLARITY_ID || typeof window === "undefined") return;
  if (/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)) return;
  (function (c, l, a, r, i) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    const t = l.createElement(r);
    t.async = 1;
    t.src = "https://www.clarity.ms/tag/" + i;
    const y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", CLARITY_ID);
}
