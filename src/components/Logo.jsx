import lightLogo from "../assets/logo-light.png";
import darkLogo from "../assets/logo-dark.png";
import { IS_SIMON } from "../lib/site.js";

// The official Capricon Technologies logo. The red wordmark stays; the word TECHNOLOGIES is
// black for light backgrounds and white for dark ones. tone="auto" follows the page theme,
// tone="dark" is for the black bands (footer, contact) that stay dark in both themes.
// Personal site wordmark: the name on top, the role underneath, in the text colour.
function Wordmark({ tone, className }) {
  return (
    <svg
      viewBox="0 0 300 64"
      role="img"
      aria-label="Simon Nkwabi"
      className={`w-auto ${tone === "dark" ? "text-white" : "text-ink"} ${className}`}
    >
      <text x="150" y="34" textAnchor="middle" fill="currentColor" fontFamily="Inter, system-ui, sans-serif" fontWeight="800" fontSize="34" letterSpacing="1">
        SIMON NKWABI
      </text>
      <text x="150" y="58" textAnchor="middle" fill="currentColor" fontFamily="Inter, system-ui, sans-serif" fontWeight="600" fontSize="10.5" letterSpacing="2.4" opacity="0.75">
        PRODUCT &amp; BUSINESS DEVELOPMENT
      </text>
    </svg>
  );
}

export default function Logo({ tone = "auto", className = "h-9", alt = "Capricon Technologies" }) {
  if (IS_SIMON) return <Wordmark tone={tone} className={className} />;
  if (tone === "dark") {
    return <img src={darkLogo} alt={alt} className={`w-auto ${className}`} draggable="false" />;
  }
  return (
    <>
      <img src={lightLogo} alt={alt} className={`logo-l w-auto ${className}`} draggable="false" />
      <img src={darkLogo} alt="" aria-hidden="true" className={`logo-d w-auto ${className}`} draggable="false" />
    </>
  );
}
