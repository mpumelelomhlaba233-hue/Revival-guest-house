import { Check, Users, BedDouble, Bath, ArrowRight } from 'lucide-react';
import { PROPERTY_INFO, type RoomType } from '../data/guestHouseData';

interface StandardRoomBlueprintProps {
  room: RoomType;
  onViewDetails: (room: RoomType) => void;
  onBookRoom: (room: RoomType) => void;
}

export function StandardRoomBlueprint({
  room,
  onViewDetails,
  onBookRoom,
}: StandardRoomBlueprintProps) {
  return (
    <article className="bg-white border border-[#dfe3dc] rounded-xl p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-stretch justify-between gap-8">
      {/* Architectural room layout schematic */}
      <div className="lg:w-72 shrink-0 bg-[#f0f2ee] border border-[#dfe3dc] rounded-lg p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-[#4d5851] mb-3">
          <span>Layout guide</span>
          <span className="tabular-nums">2 guests</span>
        </div>

        <svg
          viewBox="0 0 220 140"
          className="w-full h-auto"
          role="img"
          aria-label="Schematic floor plan of the Standard Double Room showing bed, desk, wardrobe, and tea station."
        >
          {/* Outer room frame */}
          <rect
            x="8"
            y="8"
            width="204"
            height="124"
            rx="4"
            fill="#f8f9f7"
            stroke="#1d4432"
            strokeWidth="1.5"
          />
          {/* Window opening */}
          <line x1="65" y1="8" x2="155" y2="8" stroke="#9a7b3e" strokeWidth="4" />
          {/* Double Bed */}
          <rect x="74" y="20" width="72" height="72" rx="3" fill="#e9efe9" stroke="#1d4432" strokeWidth="1" />
          <rect x="80" y="26" width="28" height="16" rx="2" fill="#ffffff" stroke="#1d4432" strokeWidth="0.9" />
          <rect x="112" y="26" width="28" height="16" rx="2" fill="#ffffff" stroke="#1d4432" strokeWidth="0.9" />
          <line x1="74" y1="54" x2="146" y2="54" stroke="#1d4432" strokeWidth="0.9" strokeDasharray="3 3" />
          {/* Bedside tables */}
          <rect x="52" y="22" width="16" height="16" rx="2" fill="#ffffff" stroke="#68746c" strokeWidth="0.9" />
          <rect x="152" y="22" width="16" height="16" rx="2" fill="#ffffff" stroke="#68746c" strokeWidth="0.9" />
          {/* Work desk */}
          <rect x="18" y="64" width="28" height="48" rx="2" fill="#ffffff" stroke="#68746c" strokeWidth="1" />
          {/* Tea / coffee & wardrobe */}
          <rect x="172" y="56" width="28" height="58" rx="2" fill="#e4e8e1" stroke="#68746c" strokeWidth="1" />
          {/* Door swing */}
          <path d="M 88 132 A 24 24 0 0 1 112 108" fill="none" stroke="#9a7b3e" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="112" y1="132" x2="112" y2="108" stroke="#1d4432" strokeWidth="1.2" />
          <text x="110" y="77" textAnchor="middle" fill="#1d4432" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            Double
          </text>
          <text x="32" y="92" textAnchor="middle" fill="#4d5851" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif" transform="rotate(-90 32 92)">
            Desk
          </text>
          <text x="186" y="88" textAnchor="middle" fill="#4d5851" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif" transform="rotate(90 186 88)">
            Wardrobe
          </text>
        </svg>

        <p className="text-[11px] text-[#68746c] mt-3">
          Check-in {PROPERTY_INFO.checkIn} · Quiet hours overnight
        </p>
      </div>

      {/* Room Details */}
      <div className="flex-1 flex flex-col justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#4d5851] mb-1">
                {room.sizeNote} · {room.bathInfo}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#161e19]">
                {room.name}
              </h3>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs text-[#68746c]">From</p>
              <p className="font-serif text-3xl font-medium text-[#161e19] tabular-nums leading-none">
                R{room.rateFrom}
                <span className="font-sans text-xs text-[#68746c] font-normal"> / night</span>
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm sm:text-base text-[#4d5851] max-w-2xl leading-relaxed">
            {room.summary}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#4d5851]">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#1d4432]" aria-hidden="true" />
              Up to {room.maxGuests} guests
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-[#1d4432]" aria-hidden="true" />
              {room.bedConfig}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-[#1d4432]" aria-hidden="true" />
              {room.bathInfo}
            </span>
          </div>

          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#2e3932]">
            {room.amenities.slice(0, 4).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#1d4432] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#e8ebe6]">
          <button
            type="button"
            onClick={() => onBookRoom(room)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1d4432] hover:bg-[#143224] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Reserve Room
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onViewDetails(room)}
            className="text-sm font-medium text-[#1d4432] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            View All Amenities
          </button>
        </div>
      </div>
    </article>
  );
}
