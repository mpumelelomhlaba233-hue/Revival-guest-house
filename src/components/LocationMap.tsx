import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { PROPERTY_INFO } from '../data/guestHouseData';

export function LocationMap() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROPERTY_INFO.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white border border-[#dfe3dc] rounded-xl overflow-hidden flex flex-col">
      {/* Architectural Corridor Schematic SVG */}
      <div className="bg-[#eff2ed] border-b border-[#dfe3dc] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 mb-3">
          <span className="text-xs font-medium text-[#4d5851] tracking-wide">
            N12 Corridor · Stilfontein &amp; Klerksdorp
          </span>
          <span className="text-xs text-[#68746c] tabular-nums">
            26.84° S, 26.76° E
          </span>
        </div>

        <svg
          viewBox="0 0 640 280"
          className="w-full h-auto rounded-lg bg-[#f8f9f7] border border-[#dfe3dc]"
          role="img"
          aria-label="Schematic map showing Revival Guest House at the corner of the N12 Highway and Kowie Street, 2 km from Stilfontein, 5 km from Matlosana Mall, and 9.5 km from Klerksdorp."
        >
          {/* Subtle grid lines */}
          <g stroke="#e6eae3" strokeWidth="1">
            <line x1="0" y1="70" x2="640" y2="70" />
            <line x1="0" y1="140" x2="640" y2="140" />
            <line x1="0" y1="210" x2="640" y2="210" />
            <line x1="160" y1="0" x2="160" y2="280" />
            <line x1="320" y1="0" x2="320" y2="280" />
            <line x1="480" y1="0" x2="480" y2="280" />
          </g>

          {/* N12 Highway */}
          <path
            d="M 20 185 C 150 175, 290 128, 430 108 C 510 96, 575 88, 620 82"
            fill="none"
            stroke="#c5ccc1"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 20 185 C 150 175, 290 128, 430 108 C 510 96, 575 88, 620 82"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeDasharray="8 8"
          />

          {/* Kowie Street intersecting N12 */}
          <path
            d="M 426 40 L 426 110 L 452 242"
            fill="none"
            stroke="#98a599"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Local road to Stilfontein Centre */}
          <path
            d="M 438 175 L 545 205"
            fill="none"
            stroke="#c5ccc1"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Highway label */}
          <g transform="translate(268, 124) rotate(-13)">
            <rect x="-24" y="-11" width="48" height="20" rx="4" fill="#1d4432" />
            <text
              x="0"
              y="3"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="10"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              N12
            </text>
          </g>

          {/* Klerksdorp node */}
          <circle cx="88" cy="176" r="6" fill="#4d5851" />
          <text
            x="88"
            y="156"
            textAnchor="middle"
            fill="#161e19"
            fontSize="12"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Klerksdorp CBD
          </text>
          <text
            x="88"
            y="202"
            textAnchor="middle"
            fill="#68746c"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            9.5 km west
          </text>

          {/* Matlosana Mall node */}
          <circle cx="215" cy="153" r="5" fill="#4d5851" />
          <text
            x="215"
            y="135"
            textAnchor="middle"
            fill="#2e3932"
            fontSize="11"
            fontWeight="500"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Matlosana Mall
          </text>
          <text
            x="215"
            y="177"
            textAnchor="middle"
            fill="#68746c"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            5.0 km
          </text>

          {/* Stilfontein Centre node */}
          <circle cx="536" cy="202" r="5" fill="#4d5851" />
          <text
            x="536"
            y="224"
            textAnchor="middle"
            fill="#2e3932"
            fontSize="11"
            fontWeight="500"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Stilfontein Centre
          </text>
          <text
            x="536"
            y="239"
            textAnchor="middle"
            fill="#68746c"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            2.0 km
          </text>

          {/* Revival Guest House Marker */}
          <circle cx="426" cy="109" r="18" fill="#1d4432" opacity="0.14" />
          <circle cx="426" cy="109" r="8" fill="#1d4432" stroke="#ffffff" strokeWidth="2.5" />
          <g transform="translate(426, 70)">
            <rect
              x="-88"
              y="-22"
              width="176"
              height="38"
              rx="6"
              fill="#161e19"
            />
            <text
              x="0"
              y="-5"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="11"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Revival Guest House
            </text>
            <text
              x="0"
              y="10"
              textAnchor="middle"
              fill="#cfd6d0"
              fontSize="9.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              2 Kowie St (Cnr N12)
            </text>
          </g>

          {/* Kowie St label */}
          <text
            x="458"
            y="220"
            fill="#4d5851"
            fontSize="10"
            fontWeight="500"
            fontFamily="Plus Jakarta Sans, sans-serif"
            transform="rotate(79 458 220)"
            textAnchor="end"
          >
            Kowie St
          </text>

          {/* Direction east indicator */}
          <text
            x="618"
            y="68"
            textAnchor="end"
            fill="#68746c"
            fontSize="9.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Potchefstroom / N12 →
          </text>
        </svg>
      </div>

      {/* Actions row */}
      <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#161e19]">
            {PROPERTY_INFO.addressLine1}, {PROPERTY_INFO.addressLine2}
          </p>
          <p className="text-xs text-[#68746c] mt-0.5">
            {PROPERTY_INFO.town} · {PROPERTY_INFO.province}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#161e19] bg-[#f0f2ee] hover:bg-[#e3e7e0] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1d4432]" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy Address
              </>
            )}
          </button>

          <a
            href={PROPERTY_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1d4432] hover:bg-[#143224] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Directions
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
