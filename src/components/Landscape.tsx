const ridges = [
  'M-100 470 C235 485 332 184 548 252 S857 140 1100 180',
  'M-100 600 C208 550 398 510 650 326 S934 269 1100 302',
  'M-100 540 C250 535 310 310 553 385 S865 348 1100 308'
];

export default function Landscape() {
  return (
    <div className="landscape" aria-hidden="true">
      <svg viewBox="0 -64 1000 614" fill="none">
        <defs>
          <linearGradient id="daylight" x2="0" y2="1">
            <stop stopColor="#ffdb86" />
            <stop offset="1" stopColor="#ea9364" />
          </linearGradient>
          <mask id="phase" maskUnits="userSpaceOnUse" x="-95" y="-95" width="190" height="190">
            <circle r="94" fill="white" />
            <circle className="moon-shadow" r="86" fill="black" />
          </mask>
          <path id="swift" d="M-18 -6 Q-7 -6 0 1 Q6 -8 18 -9 Q6 -5 0 5 Q-7 -3 -18 -6" />
          <path id="star" d="M0 -5 Q.6 -.6 4 0 Q.6 .6 0 5 Q-.6 .6 -4 0 Q-.6 -.6 0 -5" />
        </defs>
        <g className="stars" fill="#e3efff">
          <circle cx="388" cy="104" r="1.5" />
          <circle cx="451" cy="174" r="1.2" />
          <g><use href="#star" transform="translate(506 117)" /></g>
          <circle cx="549" cy="193" r="1.1" />
          <circle cx="585" cy="67" r="1.4" />
          <circle cx="721" cy="213" r="1.3" />
          <circle cx="787" cy="78" r="1.1" />
          <g><use href="#star" transform="translate(828 148)" /></g>
          <circle cx="895" cy="62" r="1.5" />
          <circle cx="947" cy="122" r="1.2" />
        </g>
        <g className="orbit">
          <g transform="translate(619 200)">
            <g className="orb">
              <circle r="94" fill="url(#daylight)" mask="url(#phase)" />
            </g>
          </g>
        </g>
        <g className="birds" fill="#965b37">
          <g transform="translate(447 153) rotate(12) scale(.62)"><use href="#swift" /></g>
          <g transform="translate(486 131) rotate(-9) scale(.83)"><use href="#swift" /></g>
          <g transform="translate(502 162) rotate(-4) scale(.45)"><use href="#swift" /></g>
        </g>
        {ridges.map((curve, index) => (
          <g key={index} className="ridge">
            <g>
              <path d={curve + ' V700 H-100 Z'} fill="var(--sky)" />
              {[1, .8, .62, .46, .36, .3, .25, .2, .15, .1].map((opacity, i) => (
                <path key={i} d={curve} transform={`translate(0 ${i * 19})`} stroke="currentColor"
                  strokeOpacity={opacity} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
