/** Cover art: the arena bill, hanging where the net should be. Figures come from the term sheet. */
export function Tab() {
  return (
    <svg className="tab" viewBox="-66 -14 540 862" role="img" aria-label="A basketball hoop with a long receipt hanging where the net should be. City of San Antonio, up to 489 million dollars. Bexar County, up to 311 million. Spurs, at least 500 million. Arena, about 1.3 billion. Signed: not yet.">
      <path d="M34 -10H426V214H34Z" fill="#fff" stroke="#15121c" strokeWidth="7" />
      <path d="M150 70H310V182H150Z" fill="none" stroke="#ff7a1a" strokeWidth="10" />
      <path d="M206 214H254V246H206Z" fill="#15121c" />
      <path d="M66 262Q66 226 230 226Q394 226 394 262" fill="none" stroke="#c94400" strokeWidth="17" />
      <path d="M86 262H374V826L356 812L338 826L320 812L302 826L284 812L266 826L248 812L230 826L212 812L194 826L176 812L158 826L140 812L122 826L104 812L86 826Z" fill="#fff" stroke="#15121c" strokeWidth="3" />
      <g fill="none" stroke="#15121c" strokeWidth="6" strokeLinecap="round" transform="translate(-14 112)">
        <circle cx="36" cy="664" r="92" fill="#ff7a1a" strokeWidth="7" />
        <path d="M-52 638Q36 676 124 640M12 575Q50 664 26 755M-34 606Q20 660 -26 731M106 604Q56 664 104 724" />
      </g>
      <path d="M66 262Q66 298 230 298Q394 298 394 262" fill="none" stroke="#ff7a1a" strokeWidth="17" strokeLinecap="round" />
      <g fontFamily="'Courier Prime', 'Courier New', monospace" fontSize="19" fill="#15121c">
        <text x="230" y="352" textAnchor="middle" fontWeight="700" fontSize="24">SPURS ARENA</text>
        <text x="230" y="376" textAnchor="middle">Split three ways</text>
        <path d="M106 396H354M106 594H354M106 652H354" stroke="#15121c" strokeWidth="2" strokeDasharray="6 5" />
        <g fontWeight="700"><text x="106" y="430">City of S.A.</text><text x="354" y="430" textAnchor="end">$489M</text><text x="106" y="490">Bexar County</text><text x="354" y="490" textAnchor="end">$311M</text><text x="106" y="550">Spurs</text><text x="354" y="550" textAnchor="end">$500M</text></g>
        <text x="106" y="452">up to</text><text x="106" y="512">up to</text><text x="106" y="572">at least</text>
        <g fontWeight="700" fontSize="24"><text x="106" y="632">ABOUT</text><text x="354" y="632" textAnchor="end">$1.3B</text></g>
        <text x="106" y="688">Signed:</text><text x="354" y="688" textAnchor="end" fontWeight="700">not yet</text>
        <text x="230" y="736" textAnchor="middle">PLEASE KEEP THIS</text><text x="230" y="758" textAnchor="middle">FOR YOUR RECORDS</text>
      </g>
    </svg>
  )
}
