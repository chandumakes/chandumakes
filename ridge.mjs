// Writes ridge-dark.svg and ridge-light.svg: the mountain line from chandumakes.com's 404 page, looping without a seam.
import { writeFileSync } from "node:fs";

const W = 840;
const H = 120;
const peak = (v) => 1 - Math.abs((((v % 1) + 1) % 1) * 2 - 1);
// Every wave fits the width a whole number of times, so the end meets the start.
const near = (x) => 8 + peak((x * 3) / W) ** 1.5 * 74 * (0.35 + 0.65 * peak(x / W + 0.2)) + peak((x * 8) / W + 0.3) * 11 + peak((x * 23) / W) * 4 + peak((x * 61) / W) * 1.5;
const far = (x) => 34 + peak((x * 2) / W + 0.35) ** 1.4 * 56 + peak((x * 7) / W) * 9 + peak((x * 29) / W) * 2;

function trace(height) {
  let d = "";
  for (let x = 0; x <= W * 2; x += 4) d += `${x ? "L" : "M"}${x} ${(H - height(x)).toFixed(1)}`;
  return d;
}

const svg = (ink) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="A mountain range drifting by">
<style>
.near{animation:drift 70s linear infinite}.far{animation:drift 160s linear infinite}
@keyframes drift{to{transform:translateX(-${W}px)}}
@media (prefers-reduced-motion:reduce){.near,.far{animation:none}}
</style>
<defs>
<linearGradient id="fill" x1="0" x2="0" y1="20" y2="${H}" gradientUnits="userSpaceOnUse"><stop stop-color="${ink}" stop-opacity=".3"/><stop offset="1" stop-color="${ink}" stop-opacity="0"/></linearGradient>
<linearGradient id="side"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".12" stop-color="#fff"/><stop offset=".88" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="edges"><rect width="${W}" height="${H}" fill="url(#side)"/></mask>
</defs>
<g mask="url(#edges)">
<path class="far" d="${trace(far)}V${H}H0Z" fill="url(#fill)" opacity=".6"/>
<g class="near"><path d="${trace(near)}V${H}H0Z" fill="url(#fill)"/><path d="${trace(near)}" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/></g>
</g>
</svg>
`;

writeFileSync(new URL("ridge-dark.svg", import.meta.url), svg("#b1b8c0"));
writeFileSync(new URL("ridge-light.svg", import.meta.url), svg("#59636e"));
