import { useEffect } from 'react';
import { X, Check, Users, BedDouble, Bath, Clock } from 'lucide-react';
import { PROPERTY_INFO, type RoomType } from '../data/guestHouseData';
import { ResilientImage } from './ResilientImage';

interface RoomDetailModalProps {
  room: RoomType | null;
  onClose: () => void;
  onReserve: (room: RoomType) => void;
}

export function RoomDetailModal({ room, onClose, onReserve }: RoomDetailModalProps) {
  useEffect(() => {
    if (!room) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [room, onClose]);

  if (!room) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-[#dfe3dc] text-[#161e19]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close room details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 text-[#161e19] border border-[#dfe3dc] hover:bg-[#f0f2ee] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {room.image ? (
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#e9efe9]">
            <ResilientImage
              src={room.image}
              alt={room.name}
              className="w-full h-full object-cover"
              fallbackTitle={room.name}
            />
          </div>
        ) : (
          <div className="bg-[#eff2ed] border-b border-[#dfe3dc] px-6 sm:px-8 pt-12 pb-6">
            <p className="text-xs font-medium text-[#4d5851] mb-1">
              {room.sizeNote} · {PROPERTY_INFO.town}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#161e19]">
              {room.name}
            </h2>
          </div>
        )}

        <div className="p-6 sm:p-8">
          {room.image && (
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-3">
              <div>
                <p className="text-xs font-medium text-[#4d5851] mb-1">
                  {room.sizeNote} · {room.bathInfo}
                </p>
                <h2
                  id="room-detail-title"
                  className="font-serif text-3xl sm:text-4xl font-medium text-[#161e19]"
                >
                  {room.name}
                </h2>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-[#68746c]">Estimated rate from</p>
                <p className="font-serif text-3xl font-medium text-[#161e19] tabular-nums">
                  R{room.rateFrom}
                  <span className="font-sans text-xs text-[#68746c] font-normal"> / night</span>
                </p>
              </div>
            </div>
          )}

          {!room.image && (
            <div className="mb-4" id="room-detail-title">
              <p className="text-xs text-[#68746c]">Estimated rate from</p>
              <p className="font-serif text-3xl font-medium text-[#161e19] tabular-nums">
                R{room.rateFrom}
                <span className="font-sans text-xs text-[#68746c] font-normal"> / night</span>
              </p>
            </div>
          )}

          <p className="text-sm sm:text-base text-[#4d5851] leading-relaxed">{room.summary}</p>

          <div className="mt-5 py-4 border-y border-[#e8ebe6] flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-[#2e3932]">
            <span className="inline-flex items-center gap-2">
              <Users className="w-4 h-4 text-[#1d4432]" aria-hidden="true" />
              Up to {room.maxGuests} guests
            </span>
            <span className="inline-flex items-center gap-2">
              <BedDouble className="w-4 h-4 text-[#1d4432]" aria-hidden="true" />
              {room.bedConfig}
            </span>
            <span className="inline-flex items-center gap-2">
              <Bath className="w-4 h-4 text-[#1d4432]" aria-hidden="true" />
              {room.bathInfo}
            </span>
          </div>

          <div className="mt-6">
            <h3 className="font-sans text-sm font-semibold text-[#161e19] mb-3">
              Included in your stay
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#2e3932]">
              {room.amenities.map((amenity) => (
                <li key={amenity} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1d4432] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 p-4 rounded-lg bg-[#f0f2ee] text-xs sm:text-sm text-[#4d5851] flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#1d4432]" aria-hidden="true" />
              Check-in {PROPERTY_INFO.checkIn}
            </span>
            <span aria-hidden="true">·</span>
            <span>Check-out {PROPERTY_INFO.checkOut}</span>
            <span aria-hidden="true">·</span>
            <span>Breakfast available on request</span>
          </div>

          <p className="mt-4 text-xs text-[#68746c]">
            Seasonal rates and breakfast inclusions vary by date. Final pricing is confirmed directly by the front desk.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-[#4d5851] hover:text-[#161e19] rounded-md transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onReserve(room);
              }}
              className="px-6 py-2.5 text-sm font-medium text-white bg-[#1d4432] hover:bg-[#143224] rounded-md transition-colors"
            >
              Reserve This Room
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
