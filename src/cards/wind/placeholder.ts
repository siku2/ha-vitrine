// An invented house seen from above, for stories without a real picture.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<rect width="100" height="100" fill="#7a9a5c"/>
<path d="M0 70 L100 58 L100 66 L0 78 Z" fill="#9c9486"/>
<rect x="26" y="22" width="40" height="30" fill="#b5654a"/>
<path d="M26 37 L66 37" stroke="#8a4a35" stroke-width="1.5"/>
<rect x="54" y="40" width="20" height="24" fill="#a85c43"/>
<path d="M64 40 L64 64" stroke="#8a4a35" stroke-width="1.5"/>
<rect x="30" y="25" width="14" height="9" fill="#2f3b52"/>
<rect x="47" y="25" width="14" height="9" fill="#2f3b52"/>
<rect x="18" y="56" width="22" height="10" fill="#c8b48a"/>
<circle cx="82" cy="24" r="7" fill="#4f7a3a"/>
<circle cx="14" cy="34" r="5" fill="#4f7a3a"/>
</svg>`;

export const PLACEHOLDER_HOUSE = `data:image/svg+xml,${encodeURIComponent(svg)}`;
