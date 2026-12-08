// Illustrated rooms: [wall, floor, sofa, accent, rug]  (palette-matched)
const P = [["#EEE8B2", "#C18D52", "#203B37", "#96CDB0", "#D9CF8A"],
["#EEE8B2", "#C18D52", "#203B37", "#96CDB0", "#D9CF8A"],
["#DCE9DF", "#B07A43", "#2D4A44", "#C18D52", "#EEE8B2"],
["#EEE8B2", "#8E6A3A", "#C18D52", "#96CDB0", "#CFC593"]];
function room(i, staged) {
    const [w, f, s, a, r] = P[i];
    let o = `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="800" height="330" fill="${w}"/><rect y="330" width="800" height="170" fill="${f}"/>
  <rect y="322" width="800" height="10" fill="#00000014"/>
  <rect x="470" y="70" width="230" height="190" fill="#fbfaf6"/><rect x="480" y="80" width="210" height="170" fill="#DCE8EA"/>
  <path d="M480 250l210-170v40l-210 130z" fill="#ffffff55"/>
  <rect x="583" y="80" width="4" height="170" fill="#fbfaf6"/><rect x="480" y="162" width="210" height="4" fill="#fbfaf6"/>
  <polygon points="470,330 700,330 800,500 330,500" fill="#ffffff22"/>`;
    if (staged) {
        o += `<ellipse cx="300" cy="430" rx="260" ry="48" fill="${r}"/>
    <ellipse cx="300" cy="360" rx="215" ry="12" fill="#00000026"/>
    <rect x="110" y="270" width="380" height="90" rx="14" fill="${s}"/>
    <rect x="85" y="295" width="50" height="75" rx="14" fill="${s}"/><rect x="465" y="295" width="50" height="75" rx="14" fill="${s}"/>
    <rect x="130" y="238" width="340" height="60" rx="14" fill="${s}"/>
    <rect x="165" y="292" width="110" height="50" rx="10" fill="#ffffff30"/><rect x="325" y="292" width="110" height="50" rx="10" fill="#ffffff30"/>
    <rect x="145" y="250" width="60" height="40" rx="8" fill="${a}"/>
    <rect x="570" y="345" width="90" height="12" rx="4" fill="#6b5a46"/><rect x="580" y="357" width="8" height="30" fill="#6b5a46"/><rect x="642" y="357" width="8" height="30" fill="#6b5a46"/>
    <rect x="718" y="300" width="42" height="60" rx="6" fill="#8a6b4a"/>
    <g fill="${a}"><ellipse cx="739" cy="270" rx="20" ry="36"/><ellipse cx="716" cy="285" rx="14" ry="28"/><ellipse cx="762" cy="285" rx="14" ry="28"/></g>
    <rect x="215" y="80" width="130" height="95" fill="${a}" opacity=".85"/><rect x="225" y="90" width="110" height="75" fill="${w}"/>
    <circle cx="280" cy="128" r="22" fill="${f}"/>`;
    }
    return o + "</svg>";
}