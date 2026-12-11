const mono = "'JetBrains Mono', monospace"

// Project-specific doodles so every card reads as real work rather than a
// generic placeholder.
export function ProjectDoodle({ variant = 0 }) {
  if (variant === 0) {
    // CRM web panel — city of leads wired into a dashboard.
    return (
      <svg className="doodle" viewBox="0 0 320 96" aria-hidden="true">
        <g stroke="#2EC4B6" strokeWidth="1" opacity="0.12">
          <path d="M0 24 H320 M0 48 H320 M0 72 H320" />
          <path d="M40 0 V96 M120 0 V96 M240 0 V96" />
        </g>
        <rect x="10" y="34" width="34" height="54" rx="2" fill="#18201D" stroke="#33413B" />
        <rect x="49" y="20" width="28" height="68" rx="2" fill="#1B2521" stroke="#33413B" />
        <rect x="82" y="42" width="30" height="46" rx="2" fill="#18201D" stroke="#33413B" />
        <g fill="#2EC4B6" opacity="0.75">
          <rect x="16" y="42" width="6" height="5" />
          <rect x="26" y="42" width="6" height="5" />
          <rect x="16" y="53" width="6" height="5" />
          <rect x="26" y="53" width="6" height="5" />
          <rect x="16" y="64" width="6" height="5" />
          <rect x="55" y="30" width="6" height="5" />
          <rect x="65" y="30" width="6" height="5" />
          <rect x="55" y="41" width="6" height="5" />
          <rect x="65" y="41" width="6" height="5" />
          <rect x="55" y="52" width="6" height="5" />
        </g>
        <rect x="26" y="64" width="6" height="5" fill="#FFB000" opacity="0.8" />
        <rect x="88" y="50" width="6" height="5" fill="#FFB000" opacity="0.8" />
        <path d="M118 50 H140" stroke="#FFB000" strokeWidth="1.4" strokeDasharray="4 3" />
        <path d="M136 45 l6 5 -6 5" fill="none" stroke="#FFB000" strokeWidth="1.4" />
        <rect x="146" y="14" width="118" height="74" rx="6" fill="#111817" stroke="#2B3833" />
        <rect x="146" y="14" width="118" height="14" rx="6" fill="#18211D" />
        <circle cx="154" cy="21" r="2" fill="#FF6B4A" />
        <circle cx="161" cy="21" r="2" fill="#FFB000" />
        <circle cx="168" cy="21" r="2" fill="#2EC4B6" />
        <text x="252" y="24" textAnchor="end" fontFamily={mono} fontSize="5" fill="#66756E">
          crm.admin
        </text>
        <rect x="154" y="36" width="42" height="5" rx="2" fill="#2EC4B6" opacity="0.85" />
        <rect x="154" y="46" width="26" height="3" rx="1.5" fill="#65736C" opacity="0.7" />
        <g fill="#2EC4B6" opacity="0.55">
          <rect x="154" y="66" width="8" height="12" rx="1" />
          <rect x="165" y="60" width="8" height="18" rx="1" />
          <rect x="176" y="70" width="8" height="8" rx="1" />
          <rect x="187" y="56" width="8" height="22" rx="1" />
          <rect x="198" y="64" width="8" height="14" rx="1" />
        </g>
        <path d="M154 84 C 168 72, 180 84, 192 70 S 224 62, 236 58" fill="none" stroke="#FFB000" strokeWidth="1.4" opacity="0.8" />
        <rect x="272" y="20" width="40" height="62" rx="5" fill="#111817" stroke="#2B3833" />
        <g fill="#FFB000" opacity="0.9">
          <circle cx="284" cy="32" r="4" />
          <circle cx="284" cy="46" r="4" />
          <circle cx="284" cy="60" r="4" fill="#2EC4B6" />
        </g>
        <rect x="292" y="30" width="13" height="3" rx="1.5" fill="#65736C" />
        <rect x="292" y="44" width="10" height="3" rx="1.5" fill="#65736C" />
        <rect x="292" y="58" width="13" height="3" rx="1.5" fill="#65736C" />
        <text x="160" y="51" fontFamily={mono} fontSize="4.6" fill="#8FA098">
          LEADS · RBAC
        </text>
      </svg>
    )
  }

  if (variant === 1) {
    // Beneficiary registration app — accessibility first, fingerprint sync.
    return (
      <svg className="doodle" viewBox="0 0 320 96" aria-hidden="true">
        <g stroke="#2EC4B6" strokeWidth="1" opacity="0.12">
          <path d="M0 24 H320 M0 48 H320 M0 72 H320" />
        </g>
        <circle cx="42" cy="48" r="24" fill="#18201D" stroke="#2EC4B6" strokeWidth="1.4" opacity="0.9" />
        <circle cx="42" cy="38" r="5.5" fill="none" stroke="#2EC4B6" strokeWidth="1.6" />
        <path d="M32 60 q10 -10 20 0" fill="none" stroke="#2EC4B6" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M42 20 V14 M42 82 V76 M14 48 H20 M64 48 H70" stroke="#2EC4B6" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
        <text x="42" y="90" textAnchor="middle" fontFamily={mono} fontSize="5" fill="#8FA098">
          ACCESSIBLE
        </text>
        <rect x="128" y="7" width="64" height="82" rx="9" fill="#111817" stroke="#33413B" />
        <rect x="134" y="15" width="52" height="62" rx="4" fill="#0A100E" />
        <g fill="none" stroke="#FFB000" strokeWidth="1.6" strokeLinecap="round">
          <path d="M149 36 a11 11 0 0 1 22 0" />
          <path d="M153 42 a7 7 0 0 1 14 0" />
          <path d="M157 48 a3 3 0 0 1 6 0" />
          <path d="M147 52 q-4 12 4 20" />
          <path d="M173 52 q4 12 -4 20" />
        </g>
        <circle cx="187" cy="70" r="9" fill="#2EC4B6" />
        <path d="M182 70 l3.5 3.5 6 -7" fill="none" stroke="#07110F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="160" y="85" textAnchor="middle" fontFamily={mono} fontSize="4.4" fill="#66756E">
          fingerprint sync
        </text>
        <path d="M206 40 H226" stroke="#2EC4B6" strokeWidth="1.3" strokeDasharray="4 3" />
        <path d="M222 35 l6 5 -6 5" fill="none" stroke="#2EC4B6" strokeWidth="1.3" />
        <rect x="234" y="26" width="74" height="44" rx="5" fill="#111817" stroke="#2B3833" />
        <rect x="242" y="34" width="26" height="4" rx="2" fill="#2EC4B6" opacity="0.8" />
        <rect x="242" y="44" width="46" height="3" rx="1.5" fill="#65736C" opacity="0.7" />
        <rect x="242" y="52" width="38" height="3" rx="1.5" fill="#65736C" opacity="0.5" />
        <rect x="242" y="60" width="52" height="3" rx="1.5" fill="#65736C" opacity="0.35" />
        <text x="238" y="82" fontFamily={mono} fontSize="4.6" fill="#8FA098">
          REST · SECURE
        </text>
      </svg>
    )
  }

  if (variant === 2) {
    // Attendance / field suite — phones, routes, check-ins.
    return (
      <svg className="doodle" viewBox="0 0 320 96" aria-hidden="true">
        <g stroke="#2EC4B6" strokeWidth="1" opacity="0.12">
          <path d="M0 24 H320 M0 48 H320 M0 72 H320" />
        </g>
        <rect x="16" y="9" width="60" height="80" rx="8" fill="#111817" stroke="#33413B" />
        <rect x="22" y="17" width="48" height="57" rx="3" fill="#0A100E" />
        <g stroke="#33413B" strokeWidth="1">
          <path d="M22 28 H70 M22 39 H70 M22 50 H70 M22 61 H70" />
        </g>
        <g fill="#2EC4B6">
          <circle cx="29" cy="23" r="2" />
          <circle cx="29" cy="34" r="2" />
          <circle cx="29" cy="45" r="2" fill="#FFB000" />
          <circle cx="29" cy="56" r="2" />
        </g>
        <g fill="#65736C" opacity="0.7">
          <rect x="34" y="21" width="20" height="3" rx="1.5" />
          <rect x="34" y="32" width="26" height="3" rx="1.5" />
          <rect x="34" y="43" width="18" height="3" rx="1.5" />
          <rect x="34" y="54" width="24" height="3" rx="1.5" />
        </g>
        <rect x="26" y="76" width="40" height="6" rx="3" fill="#2EC4B6" opacity="0.8" />
        <text x="46" y="80.6" textAnchor="middle" fontFamily={mono} fontSize="4" fill="#07110F">
          CHECK IN
        </text>
        <rect x="92" y="10" width="176" height="76" rx="6" fill="#111817" stroke="#2B3833" />
        <g stroke="#26332D" strokeWidth="1">
          <path d="M92 30 H268 M92 50 H268 M92 70 H268 M125 10 V86 M165 10 V86 M205 10 V86 M245 10 V86" />
        </g>
        <path d="M102 78 C 130 66, 140 44, 172 48 S 216 68, 254 28" fill="none" stroke="#FFB000" strokeWidth="1.4" strokeDasharray="5 4" />
        <g>
          <path d="M122 46 l0 12 6 -5 5 8 3 -2 -5 -8 7 -1 Z" fill="#2EC4B6" />
          <circle cx="125" cy="58" r="1.6" fill="#2EC4B6" />
        </g>
        <g>
          <path d="M196 56 l0 12 6 -5 5 8 3 -2 -5 -8 7 -1 Z" fill="#FF6B4A" />
        </g>
        <g>
          <path d="M252 20 l0 12 6 -5 5 8 3 -2 -5 -8 7 -1 Z" fill="#FFB000" />
        </g>
        <text x="100" y="24" fontFamily={mono} fontSize="4.6" fill="#8FA098">
          FIELD ROUTE
        </text>
        <g fill="#65736C" opacity="0.6">
          <rect x="238" y="12" width="12" height="2" rx="1" />
          <rect x="238" y="16" width="8" height="2" rx="1" />
        </g>
        <g transform="translate(286 32)">
          <path d="M0 14 a12 12 0 0 1 24 0 a7 7 0 0 1 -7 7 h-4 l-5 5 v-5 a12 12 0 0 1 -8 -7 Z" fill="none" stroke="#2EC4B6" strokeWidth="1.3" />
          <path d="M6 14 h12" stroke="#2EC4B6" strokeWidth="1" opacity="0.6" />
        </g>
      </svg>
    )
  }

  if (variant === 3) {
    // Pharma admin — capsules, leaves, MIS charts.
    return (
      <svg className="doodle" viewBox="0 0 320 96" aria-hidden="true">
        <g stroke="#2EC4B6" strokeWidth="1" opacity="0.12">
          <path d="M0 24 H320 M0 48 H320 M0 72 H320" />
        </g>
        <g transform="rotate(-28 62 50)">
          <rect x="34" y="40" width="56" height="22" rx="11" fill="#FF6B4A" opacity="0.85" />
          <path d="M62 40 v22" stroke="#0A100E" strokeWidth="1.5" />
          <rect x="34" y="40" width="28" height="22" rx="11" fill="#F1EADB" opacity="0.9" />
          <path d="M39 44 q4 6 0 14" fill="none" stroke="#0A100E" strokeWidth="1" opacity="0.35" />
        </g>
        <path d="M100 22 C 112 30, 112 46, 100 56 C 88 46, 88 30, 100 22 Z" fill="#2EC4B6" opacity="0.65" />
        <path d="M100 26 V52" stroke="#07110F" strokeWidth="1" opacity="0.5" />
        <text x="62" y="80" textAnchor="middle" fontFamily={mono} fontSize="4.8" fill="#8FA098">
          PHARMA
        </text>
        <rect x="140" y="12" width="124" height="74" rx="6" fill="#111817" stroke="#2B3833" />
        <rect x="148" y="22" width="38" height="5" rx="2" fill="#2EC4B6" opacity="0.8" />
        <rect x="148" y="33" width="24" height="3" rx="1.5" fill="#65736C" opacity="0.6" />
        <path d="M148 72 H254" stroke="#2B3833" />
        <g fill="#FFB000">
          <rect x="152" y="54" width="9" height="18" rx="1" opacity="0.7" />
          <rect x="165" y="46" width="9" height="26" rx="1" opacity="0.8" />
          <rect x="178" y="58" width="9" height="14" rx="1" opacity="0.6" />
          <rect x="191" y="40" width="9" height="32" rx="1" />
          <rect x="204" y="50" width="9" height="22" rx="1" opacity="0.7" />
        </g>
        <path d="M152 44 C 172 34, 190 50, 212 30 S 244 26, 252 22" fill="none" stroke="#2EC4B6" strokeWidth="1.4" />
        <rect x="276" y="26" width="34" height="48" rx="4" fill="#111817" stroke="#2B3833" />
        <rect x="282" y="34" width="22" height="4" rx="2" fill="#FF6B4A" opacity="0.85" />
        <rect x="282" y="43" width="14" height="3" rx="1.5" fill="#65736C" />
        <rect x="282" y="51" width="18" height="3" rx="1.5" fill="#65736C" />
        <circle cx="293" cy="64" r="4" fill="none" stroke="#2EC4B6" strokeWidth="1.3" />
      </svg>
    )
  }

  if (variant === 4) {
    // Vendor billing — spreadsheets in, reports out.
    return (
      <svg className="doodle" viewBox="0 0 320 96" aria-hidden="true">
        <g stroke="#2EC4B6" strokeWidth="1" opacity="0.12">
          <path d="M0 24 H320 M0 48 H320 M0 72 H320" />
        </g>
        <rect x="14" y="12" width="128" height="72" rx="4" fill="#111817" stroke="#2B3833" />
        <rect x="14" y="12" width="128" height="13" rx="3" fill="#18211D" />
        <text x="21" y="21.5" fontFamily={mono} fontSize="4.6" fill="#8FA098">
          vendor.xlsx
        </text>
        <g stroke="#2B3833" strokeWidth="1">
          <path d="M14 34 H142 M14 47 H142 M14 60 H142 M14 73 H142" />
          <path d="M48 25 V84 M82 25 V84 M116 25 V84" />
        </g>
        <g fill="#65736C" opacity="0.6">
          <rect x="20" y="28" width="20" height="3" rx="1.5" />
          <rect x="20" y="41" width="22" height="3" rx="1.5" />
          <rect x="20" y="54" width="18" height="3" rx="1.5" />
          <rect x="20" y="67" width="20" height="3" rx="1.5" />
          <rect x="54" y="28" width="20" height="3" rx="1.5" />
          <rect x="54" y="41" width="22" height="3" rx="1.5" />
          <rect x="54" y="54" width="18" height="3" rx="1.5" />
        </g>
        <rect x="88" y="38" width="24" height="9" rx="1" fill="#FFB000" opacity="0.85" />
        <rect x="88" y="64" width="24" height="9" rx="1" fill="#2EC4B6" opacity="0.5" />
        <path d="M150 48 H172" stroke="#2EC4B6" strokeWidth="1.4" strokeDasharray="4 3" />
        <path d="M168 43 l6 5 -6 5" fill="none" stroke="#2EC4B6" strokeWidth="1.4" />
        <g transform="rotate(6 206 50)">
          <rect x="178" y="18" width="54" height="64" rx="4" fill="#F1EADB" opacity="0.92" />
          <rect x="186" y="28" width="26" height="4" rx="2" fill="#201D17" opacity="0.7" />
          <rect x="186" y="38" width="36" height="3" rx="1.5" fill="#80766A" />
          <rect x="186" y="46" width="30" height="3" rx="1.5" fill="#80766A" />
          <rect x="186" y="54" width="38" height="3" rx="1.5" fill="#80766A" />
          <text x="214" y="74" textAnchor="end" fontFamily={mono} fontSize="7" fontWeight="700" fill="#B06400">
            ₹
          </text>
        </g>
        <g transform="rotate(-5 238 52)">
          <rect x="212" y="24" width="50" height="58" rx="4" fill="#FBF5E8" opacity="0.9" />
          <rect x="220" y="34" width="24" height="3" rx="1.5" fill="#80766A" />
          <rect x="220" y="42" width="32" height="3" rx="1.5" fill="#80766A" />
          <rect x="220" y="50" width="28" height="3" rx="1.5" fill="#80766A" />
          <rect x="220" y="60" width="20" height="8" rx="2" fill="#2EC4B6" opacity="0.8" />
        </g>
        <g transform="translate(284 28)">
          <circle r="12" fill="none" stroke="#FFB000" strokeWidth="1.5" />
          <path d="M0 -7 V0 H7" fill="none" stroke="#FFB000" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M-4 0 a5 5 0 0 0 8 4" fill="none" stroke="#FFB000" strokeWidth="1.3" />
        </g>
        <text x="190" y="92" fontFamily={mono} fontSize="4.6" fill="#8FA098">
          AUTO PARSE · MIS
        </text>
      </svg>
    )
  }

  // TrendKart — deals, carts and affiliate growth.
  return (
    <svg className="doodle" viewBox="0 0 320 96" aria-hidden="true">
      <g stroke="#2EC4B6" strokeWidth="1" opacity="0.12">
        <path d="M0 24 H320 M0 48 H320 M0 72 H320" />
      </g>
      <rect x="14" y="12" width="94" height="72" rx="6" fill="#111817" stroke="#2B3833" />
      <rect x="22" y="20" width="36" height="30" rx="3" fill="#18211D" stroke="#2B3833" />
      <path d="M24 44 l9 -9 6 6 8 -10 9 13" fill="none" stroke="#2EC4B6" strokeWidth="1.2" />
      <rect x="22" y="56" width="28" height="4" rx="2" fill="#65736C" opacity="0.7" />
      <rect x="22" y="64" width="18" height="4" rx="2" fill="#FFB000" opacity="0.8" />
      <rect x="64" y="20" width="36" height="30" rx="3" fill="#18211D" stroke="#2B3833" />
      <path d="M70 42 l8 -12 6 8 6 -6 6 10" fill="none" stroke="#FF6B4A" strokeWidth="1.2" />
      <rect x="64" y="56" width="28" height="4" rx="2" fill="#65736C" opacity="0.7" />
      <rect x="64" y="64" width="20" height="4" rx="2" fill="#2EC4B6" opacity="0.8" />
      <text x="22" y="79" fontFamily={mono} fontSize="4.4" fill="#8FA098">
        DEALS
      </text>
      <g transform="translate(140 34)">
        <path d="M0 8 H8 L14 34 H42 L48 14 H12" fill="none" stroke="#FFB000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="42" r="3.4" fill="#FFB000" />
        <circle cx="37" cy="42" r="3.4" fill="#FFB000" />
        <path d="M14 12 L20 12" stroke="#2EC4B6" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="M210 66 L210 38 L204 44 M210 38 L216 44" fill="none" stroke="#2EC4B6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="228" y="26" width="78" height="46" rx="5" fill="#111817" stroke="#2B3833" />
      <rect x="236" y="34" width="44" height="5" rx="2" fill="#FF6B4A" opacity="0.85" />
      <rect x="236" y="45" width="28" height="3" rx="1.5" fill="#65736C" opacity="0.7" />
      <rect x="236" y="53" width="38" height="3" rx="1.5" fill="#65736C" opacity="0.5" />
      <rect x="236" y="62" width="22" height="6" rx="2" fill="#2EC4B6" opacity="0.8" />
      <text x="228" y="84" fontFamily={mono} fontSize="4.6" fill="#8FA098">
        AFFILIATE FEED
      </text>
    </svg>
  )
}

export function AutomationDoodle({ variant = 'sheet' }) {
  if (variant === 'chat') {
    return (
      <svg className="auto-doodle" viewBox="0 0 120 94" aria-hidden="true">
        <rect x="10" y="14" width="66" height="34" rx="10" fill="#121817" stroke="#2EC4B6" strokeWidth="1.4" />
        <path d="M22 48 l-4 10 13 -10" fill="#121817" stroke="#2EC4B6" strokeWidth="1.4" strokeLinejoin="round" />
        <g fill="#2EC4B6">
          <circle cx="30" cy="31" r="2.4" />
          <circle cx="42" cy="31" r="2.4" />
          <circle cx="54" cy="31" r="2.4" />
        </g>
        <rect x="44" y="50" width="64" height="32" rx="10" fill="#121817" stroke="#FFB000" strokeWidth="1.4" />
        <path d="M96 82 l4 9 -12 -9" fill="#121817" stroke="#FFB000" strokeWidth="1.4" strokeLinejoin="round" />
        <rect x="54" y="61" width="30" height="3" rx="1.5" fill="#65736C" />
        <rect x="54" y="69" width="20" height="3" rx="1.5" fill="#65736C" opacity="0.6" />
        <path d="M88 20 l14 10 -14 10" fill="none" stroke="#FF6B4A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="60" y="92" textAnchor="middle" fontFamily={mono} fontSize="4.8" fill="#8FA098">
          WHATSAPP
        </text>
      </svg>
    )
  }

  if (variant === 'cloud') {
    return (
      <svg className="auto-doodle" viewBox="0 0 120 94" aria-hidden="true">
        <path
          d="M30 52 a14 14 0 0 1 2 -28 a18 18 0 0 1 34 -2 a13 13 0 0 1 12 22 Z"
          fill="none"
          stroke="#2EC4B6"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <g fill="#FFB000">
          <circle cx="40" cy="58" r="2.4" />
          <circle cx="60" cy="58" r="2.4" />
          <circle cx="80" cy="58" r="2.4" />
        </g>
        <path d="M60 48 V56" stroke="#FFB000" strokeWidth="1.4" strokeDasharray="2 2" />
        <g transform="translate(24 62)">
          <rect width="72" height="10" rx="2" fill="#121817" stroke="#2B3833" />
          <rect x="4" y="4" width="30" height="2" rx="1" fill="#2EC4B6" opacity="0.6" />
          <circle cx="66" cy="5" r="1.6" fill="#2EC4B6" />
        </g>
        <g transform="translate(32 76)">
          <rect width="56" height="9" rx="2" fill="#121817" stroke="#2B3833" />
          <rect x="4" y="3.5" width="22" height="2" rx="1" fill="#FFB000" opacity="0.6" />
          <circle cx="50" cy="4.5" r="1.6" fill="#FFB000" />
        </g>
        <text x="60" y="92" textAnchor="middle" fontFamily={mono} fontSize="4.8" fill="#8FA098">
          AWS · PM2
        </text>
      </svg>
    )
  }

  if (variant === 'shield') {
    return (
      <svg className="auto-doodle" viewBox="0 0 120 94" aria-hidden="true">
        <path
          d="M60 12 L94 24 V50 C94 70 78 82 60 88 C42 82 26 70 26 50 V24 Z"
          fill="#121817"
          stroke="#2EC4B6"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M46 50 l9 9 19 -20" fill="none" stroke="#FFB000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <g stroke="#2EC4B6" strokeWidth="1" opacity="0.4">
          <path d="M40 34 H80 M40 61 H80" />
        </g>
        <circle cx="60" cy="34" r="4" fill="none" stroke="#2EC4B6" strokeWidth="1.3" />
        <path d="M60 38 v6" stroke="#2EC4B6" strokeWidth="1.3" />
        <text x="60" y="92" textAnchor="middle" fontFamily={mono} fontSize="4.8" fill="#8FA098">
          JWT · RBAC
        </text>
      </svg>
    )
  }

  // sheet → MIS
  return (
    <svg className="auto-doodle" viewBox="0 0 120 94" aria-hidden="true">
      <rect x="8" y="18" width="58" height="58" rx="4" fill="#121817" stroke="#2B3833" />
      <g stroke="#2B3833" strokeWidth="1">
        <path d="M8 32 H66 M8 46 H66 M8 60 H66 M26 18 V76 M44 18 V76" />
      </g>
      <rect x="12" y="22" width="10" height="3" rx="1.5" fill="#2EC4B6" opacity="0.7" />
      <rect x="30" y="36" width="10" height="3" rx="1.5" fill="#65736C" opacity="0.6" />
      <rect x="12" y="50" width="10" height="3" rx="1.5" fill="#65736C" opacity="0.6" />
      <rect x="30" y="64" width="28" height="7" rx="1" fill="#FFB000" opacity="0.85" />
      <path d="M72 47 H86" stroke="#FFB000" strokeWidth="1.4" strokeDasharray="4 3" />
      <path d="M82 42 l6 5 -6 5" fill="none" stroke="#FFB000" strokeWidth="1.4" />
      <path d="M94 70 V44" stroke="#2EC4B6" strokeWidth="1.4" />
      <path d="M94 44 l-7 8 M94 44 l7 8" fill="none" stroke="#2EC4B6" strokeWidth="1.4" strokeLinecap="round" />
      <g fill="#2EC4B6" opacity="0.6">
        <rect x="96" y="60" width="5" height="10" rx="1" />
        <rect x="104" y="54" width="5" height="16" rx="1" />
        <rect x="112" y="48" width="5" height="22" rx="1" />
      </g>
      <text x="60" y="92" textAnchor="middle" fontFamily={mono} fontSize="4.8" fill="#8FA098">
        XLSX · MIS
      </text>
    </svg>
  )
}
