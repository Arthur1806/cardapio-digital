// Soft açaí-purple backdrop behind the carousel: glowing purple blobs, a few
// leaves in the corners and scattered berries. Plain SVG, so nothing is fetched.

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="a" cx="78%" cy="18%" r="55%"><stop offset="0" stop-color="#b57fd6" stop-opacity=".75"/><stop offset="1" stop-color="#b57fd6" stop-opacity="0"/></radialGradient>
<radialGradient id="b" cx="12%" cy="92%" r="60%"><stop offset="0" stop-color="#6d2385" stop-opacity=".55"/><stop offset="1" stop-color="#6d2385" stop-opacity="0"/></radialGradient>
<radialGradient id="c" cx="40%" cy="40%" r="45%"><stop offset="0" stop-color="#fbf6fd"/><stop offset="1" stop-color="#fbf6fd" stop-opacity="0"/></radialGradient>
<path id="l" d="M0 0C40-30 110-30 150 0 110 30 40 30 0 0Z"/>
</defs>
<rect width="1200" height="900" fill="#efe2f6"/>
<rect width="1200" height="900" fill="url(#a)"/>
<rect width="1200" height="900" fill="url(#b)"/>
<rect width="1200" height="900" fill="url(#c)"/>
<g fill="#4f8f45" fill-opacity=".16">
<use href="#l" transform="translate(1040 760) rotate(-35) scale(1.6)"/>
<use href="#l" transform="translate(1080 820) rotate(-75) scale(1.3)"/>
<use href="#l" transform="translate(1000 840) rotate(-10) scale(1.1)"/>
<use href="#l" transform="translate(-20 120) rotate(25) scale(1.5)"/>
<use href="#l" transform="translate(-10 60) rotate(-15) scale(1.1)"/>
</g>
<g fill="#4a1360" fill-opacity=".14">
<circle cx="1110" cy="700" r="18"/><circle cx="1140" cy="728" r="15"/><circle cx="1098" cy="742" r="14"/>
<circle cx="120" cy="210" r="14"/><circle cx="146" cy="232" r="11"/>
<circle cx="560" cy="860" r="12"/><circle cx="590" cy="874" r="9"/>
<circle cx="880" cy="70" r="10"/>
</g>
</svg>`

export const ACAI_BACKDROP = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)
