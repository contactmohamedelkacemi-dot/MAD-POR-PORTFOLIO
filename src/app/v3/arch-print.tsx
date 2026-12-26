import Terminal from "./terminal";

// Two-colour desktop computer, drawn on the same plate as the original artwork.
export default function ArchPrint({ missing = false }: { missing?: boolean }) {
  const paper = "var(--paper)";
  const ink = "currentColor";
  const rows = [
    [1,1,1,1,1,1,1,1,1,1,1,1,2],
    [1.5,1,1,1,1,1,1,1,1,1,1,1,1.5],
    [1.8,1,1,1,1,1,1,1,1,1,1,2.2],
    [2.4,1,1,1,1,1,1,1,1,1,2.6],
    [1.4,1.4,1.4,6,1.4,1.2,1.2],
  ];

  return (
    <div className="arch-print" aria-hidden="true">
      <svg viewBox="0 0 500 460" fill={paper} stroke={ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <defs>
          <pattern id="crt-shade" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.15" fill={ink} stroke="none"/>
          </pattern>
          <pattern id="crt-lines" width="6" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 0H6" stroke={paper} strokeWidth=".8" opacity=".32"/>
          </pattern>
        </defs>

        {/* Desktop shadows and mouse cord */}
        <g fill={ink} stroke="none">
          <path d="M66 323L342 294 455 313 306 365 96 347Z"/>
          <path d="M24 403L301 392 370 390 289 441Z"/>
          <path d="M355 410L430 380 471 396 417 424Z"/>
        </g>
        <path d="M397 293C476 300 472 334 428 337S371 359 416 379" fill="none"/>

        {/* Recessed plinth, top and vented side */}
        <path d="M96 289V320Q96 328 105 329L317 350Q326 351 334 347L409 310V280Z" fill={ink}/>
        <path d="M108 317L318 338" stroke={paper} strokeWidth="3"/>
        <path d="M85 57L163 24Q172 20 187 21L403 39Q420 40 420 56V284Q420 297 409 302L330 339Z"/>
        <path d="M329 78L416 45Q421 49 420 60V284Q420 297 409 302L330 339Z" fill="url(#crt-shade)"/>
        <path d="M362 67V322M400 54V304" fill="none" strokeWidth="3"/>
        <path d="M340 86L414 55M345 318L416 284" fill="none" strokeWidth="2.5"/>
        <g transform="matrix(1 -.43 0 1 368 106)" strokeWidth="3.5">
          {Array.from({length:14},(_,i)=><path key={i} d={`M0 ${i*7}h26`}/>)}
          {Array.from({length:6},(_,i)=><path key={i} d={`M0 ${158+i*6}h26`}/>)}
        </g>
        <g transform="matrix(1 .087 -1 .41 194 30)" strokeWidth="3">
          {Array.from({length:19},(_,i)=><path key={i} d={`M${i*7} 0v26`}/>)}
        </g>

        {/* Front fascia and curved glass */}
        <g transform="matrix(1 .1 0 1 78 52)">
          <rect width="264" height="263" rx="15" strokeWidth="6"/>
          <rect x="16" y="16" width="232" height="175" rx="17" strokeWidth="3"/>
          <path d="M20 184L37 166 230 164 244 184Q240 190 229 190H34Q24 190 20 184Z" fill="url(#crt-shade)" strokeWidth="2"/>
          <path d="M29 50Q30 33 48 31Q131 24 216 31Q234 33 235 50Q241 103 235 156Q233 173 216 175Q131 182 48 175Q30 173 29 156Q23 103 29 50Z" fill={ink}/>
          <rect x="32" y="35" width="200" height="136" rx="19" stroke="none" fill="url(#crt-lines)"/>
          <path d="M46 77L47 56Q48 46 60 46L93 44" fill="none" stroke={paper} strokeWidth="3"/>
          {missing ? <g stroke="none" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
            <text x="132" y="117" fontSize="76">404</text>
            <text x="132" y="144" fontSize="15">&gt; FILE MISSING</text>
            <rect className="lost-cursor" x="201" y="132" width="8" height="13"/>
          </g> : <Terminal/>}
          <path d="M214 157Q221 156 221 143" fill="none" stroke={paper} strokeWidth="2"/>
          <rect x="134" y="213" width="108" height="11" rx="5" fill={ink} stroke="none"/>
          <circle cx="235" cy="237" r="3" stroke="none" fill={ink}/>
          <rect x="22" y="211" width="31" height="28" rx="4" strokeWidth="3"/>
          <path d="M30 219V231M37 219V231M44 219V231" strokeWidth="3"/>
        </g>

        {/* Mechanical keyboard */}
        <path d="M21 391V401L285 435 353 389V378Z"/>
        <path d="M21 391L89 346 353 378 285 425Z"/>
        <g transform="matrix(1 .124 -1.36 .91 94 351)" strokeWidth="1.7">
          {rows.map((row,y)=>row.map((width,x)=>(
            <rect key={y+"-"+x} x={row.slice(0,x).reduce((a,b)=>a+b,0)*17} y={y*8.2}
              width={width*17-3} height="6.2" rx="1" fill={paper}/>
          )))}
        </g>
        <path d="M285 425V434"/>
        {/* Single-button mouse */}
        <path d="M355 399Q355 391 364 385L400 363Q408 358 419 361L447 367Q456 369 456 382V389L413 418 355 410Z"/>
        <path d="M356 398L410 406 453 378M410 406V417M387 374L434 383" fill="none" strokeWidth="3"/>
      </svg>
    </div>
  );
}
