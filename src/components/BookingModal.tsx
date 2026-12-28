import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { X, Check, Copy, Phone, Mail } from 'lucide-react';
import { PROPERTY_INFO, ROOMS } from '../data/guestHouseData';

export type InquiryMode = 'stay' | 'event';

export interface SavedInquiry {
  reference: string;
  mode: InquiryMode;
  fullName: string;
  email: string;
  phone: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  eventType?: string;
  includeBreakfast: boolean;
  notes: string;
  nights: number;
  estimatedTotal: number;
  createdAt: string;
}

interface BookingModalProps {
  isOpen: boolean;
  initialMode: InquiryMode;
  initialRoomId?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  onClose: () => void;
  onInquirySaved: (inquiry: SavedInquiry) => void;
}

function daysBetween(start: string, end: string): number {
  if (!start || !end) return 1;
  const s = new Date(start + 'T00:00:00');
  const e = new Date(end + 'T00:00:00');
  const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

function defaultDateOffset(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split('T')[0];
}

export function BookingModal({
  isOpen,
  initialMode,
  initialRoomId = 'deluxe-double',
  initialCheckIn,
  initialCheckOut,
  initialGuests = 2,
  onClose,
  onInquirySaved,
}: BookingModalProps) {
  const [mode, setMode] = useState<InquiryMode>(initialMode);
  const [roomId, setRoomId] = useState(initialRoomId);
  const [checkIn, setCheckIn] = useState(initialCheckIn || defaultDateOffset(1));
  const [checkOut, setCheckOut] = useState(initialCheckOut || defaultDateOffset(2));
  const [guests, setGuests] = useState(initialGuests);
  const [includeBreakfast, setIncludeBreakfast] = useState(true);
  const [eventType, setEventType] = useState('Conference / Business Meeting');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setMode(initialMode);
    setRoomId(initialRoomId || 'deluxe-double');
    setCheckIn(initialCheckIn || defaultDateOffset(1));
    setCheckOut(initialCheckOut || defaultDateOffset(2));
    setGuests(initialGuests || 2);
    setError('');
    setSubmitted(null);
    setCopied(false);
  }, [isOpen, initialMode, initialRoomId, initialCheckIn, initialCheckOut, initialGuests]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const selectedRoom = useMemo(
    () => ROOMS.find((r) => r.id === roomId) ?? ROOMS[0],
    [roomId],
  );

  const nights = useMemo(() => daysBetween(checkIn, checkOut), [checkIn, checkOut]);
  const estimatedTotal = useMemo(() => {
    if (mode === 'event') return 0;
    const breakfastAllowance = includeBreakfast ? 85 * guests * nights : 0;
    return selectedRoom.rateFrom * nights + breakfastAllowance;
  }, [mode, selectedRoom.rateFrom, nights, includeBreakfast, guests]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 9) {
      setError('Please enter a reachable phone or WhatsApp number.');
      return;
    }
    if (mode === 'stay' && checkOut <= checkIn) {
      setError('Check-out date must be after the check-in date.');
      return;
    }

    const refNum = `RV-${Math.floor(100000 + Math.random() * 899999)}`;
    const inquiry: SavedInquiry = {
      reference: refNum,
      mode,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      roomId: selectedRoom.id,
      roomName: mode === 'event' ? eventType : selectedRoom.name,
      checkIn,
      checkOut: mode === 'event' ? checkIn : checkOut,
      guests,
      eventType: mode === 'event' ? eventType : undefined,
      includeBreakfast,
      notes: notes.trim(),
      nights: mode === 'event' ? 1 : nights,
      estimatedTotal,
      createdAt: new Date().toLocaleDateString('en-ZA', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setSubmitted(inquiry);
    onInquirySaved(inquiry);
  };

  const buildSummaryText = (inq: SavedInquiry) => {
    const lines = [
      `Revival Guest House Inquiry (${inq.reference})`,
      `Name: ${inq.fullName}`,
      `Email: ${inq.email}`,
      `Phone: ${inq.phone}`,
      inq.mode === 'stay'
        ? `Room: ${inq.roomName} | ${inq.checkIn} to ${inq.checkOut} (${inq.nights} night${inq.nights > 1 ? 's' : ''}) | ${inq.guests} guest${inq.guests > 1 ? 's' : ''}`
        : `Event: ${inq.eventType} | Date: ${inq.checkIn} | Approx. ${inq.guests} guests`,
      inq.mode === 'stay'
        ? `Breakfast: ${inq.includeBreakfast ? 'Requested' : 'Room only'} | Guide estimate: R${inq.estimatedTotal}`
        : '',
      inq.notes ? `Notes: ${inq.notes}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submitted));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white rounded-xl border border-[#dfe3dc] text-[#161e19]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5 bg-white border-b border-[#e8ebe6]">
          <div>
            <h2 id="booking-modal-title" className="font-serif text-2xl sm:text-3xl font-medium">
              {submitted ? 'Inquiry Ready' : mode === 'stay' ? 'Book Your Stay' : 'Event Inquiry'}
            </h2>
            <p className="text-xs text-[#68746c] mt-0.5">
              {PROPERTY_INFO.addressLine1}, {PROPERTY_INFO.town}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#4d5851] hover:bg-[#f0f2ee] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-[#e9efe9] text-[#1d4432]">
              <Check className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-semibold">Reference {submitted.reference}</p>
                <p className="mt-1 text-[#2e483b]">
                  Your request summary has been saved on this device. Send it directly to the front desk via email or call to confirm availability and payment details.
                </p>
              </div>
            </div>

            <dl className="mt-6 divide-y divide-[#e8ebe6] text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#68746c]">Guest</dt>
                <dd className="font-medium text-right">{submitted.fullName}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#68746c]">
                  {submitted.mode === 'stay' ? 'Selected room' : 'Event type'}
                </dt>
                <dd className="font-medium text-right">{submitted.roomName}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#68746c]">
                  {submitted.mode === 'stay' ? 'Dates' : 'Preferred date'}
                </dt>
                <dd className="font-medium tabular-nums text-right">
                  {submitted.mode === 'stay'
                    ? `${submitted.checkIn} → ${submitted.checkOut} (${submitted.nights} night${submitted.nights > 1 ? 's' : ''})`
                    : submitted.checkIn}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#68746c]">Guests</dt>
                <dd className="font-medium tabular-nums text-right">{submitted.guests}</dd>
              </div>
              {submitted.mode === 'stay' && (
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#68746c]">Guide estimate (incl. request)</dt>
                  <dd className="font-serif text-xl font-semibold text-[#1d4432] tabular-nums">
                    R{submitted.estimatedTotal}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`mailto:${PROPERTY_INFO.email}?subject=${encodeURIComponent(
                  `${submitted.mode === 'stay' ? 'Booking Inquiry' : 'Event Inquiry'} — ${submitted.reference}`,
                )}&body=${encodeURIComponent(buildSummaryText(submitted))}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#1d4432] hover:bg-[#143224] rounded-md transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email Front Desk
              </a>
              <a
                href={PROPERTY_INFO.phoneLandlineHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#161e19] bg-[#f0f2ee] hover:bg-[#e3e7e0] rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call {PROPERTY_INFO.phoneLandline}
              </a>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 pt-4 border-t border-[#e8ebe6]">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1d4432] hover:underline"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Summary copied' : 'Copy inquiry summary'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium text-[#4d5851] hover:text-[#161e19]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5" noValidate>
            {/* Mode segmented toggle */}
            <div className="grid grid-cols-2 p-1 bg-[#f0f2ee] rounded-lg" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'stay'}
                onClick={() => setMode('stay')}
                className={`py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === 'stay'
                    ? 'bg-white text-[#161e19] shadow-xs'
                    : 'text-[#4d5851] hover:text-[#161e19]'
                }`}
              >
                Room Reservation
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'event'}
                onClick={() => setMode('event')}
                className={`py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === 'event'
                    ? 'bg-white text-[#161e19] shadow-xs'
                    : 'text-[#4d5851] hover:text-[#161e19]'
                }`}
              >
                Event / Conference
              </button>
            </div>

            {mode === 'stay' ? (
              <>
                <div>
                  <label htmlFor="modal-room" className="block text-xs font-medium text-[#4d5851] mb-1.5">
                    Room category
                  </label>
                  <select
                    id="modal-room"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#cfd5cb] rounded-md text-[#161e19] focus:border-[#1d4432]"
                  >
                    {ROOMS.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name} — from R{room.rateFrom}/night
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label htmlFor="modal-checkin" className="block text-xs font-medium text-[#4d5851] mb-1.5">
                      Check-in
                    </label>
                    <input
                      id="modal-checkin"
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-white border border-[#cfd5cb] rounded-md text-[#161e19] tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-checkout" className="block text-xs font-medium text-[#4d5851] mb-1.5">
                      Check-out
                    </label>
                    <input
                      id="modal-checkout"
                      type="date"
                      value={checkOut}
                      min={checkIn}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-white border border-[#cfd5cb] rounded-md text-[#161e19] tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-guests" className="block text-xs font-medium text-[#4d5851] mb-1.5">
                      Guests
                    </label>
                    <select
                      id="modal-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full px-3 py-2.5 text-sm bg-white border border-[#cfd5cb] rounded-md text-[#161e19] tabular-nums"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'guest' : 'guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <label className="flex items-center justify-between gap-4 p-3.5 rounded-lg bg-[#f0f2ee] cursor-pointer">
                  <span className="flex items-center gap-2.5 text-sm text-[#2e3932]">
                    <input
                      type="checkbox"
                      checked={includeBreakfast}
                      onChange={(e) => setIncludeBreakfast(e.target.checked)}
                      className="w-4 h-4 accent-[#1d4432]"
                    />
                    Include breakfast request (~R85 / guest / morning)
                  </span>
                </label>
              </>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2">
                  <label htmlFor="modal-event-type" className="block text-xs font-medium text-[#4d5851] mb-1.5">
                    Event type
                  </label>
                  <select
                    id="modal-event-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#cfd5cb] rounded-md text-[#161e19]"
                  >
                    <option>Conference / Business Meeting</option>
                    <option>Wedding Reception or Banquet</option>
                    <option>Private Celebration / Braai</option>
                    <option>Group Accommodation Block</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="modal-event-guests" className="block text-xs font-medium text-[#4d5851] mb-1.5">
                    Est. attendees
                  </label>
                  <input
                    id="modal-event-guests"
                    type="number"
                    min={5}
                    max={200}
                    value={guests}
                    onChange={(e) => setGuests(Math.max(5, Number(e.target.value)))}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#cfd5cb] rounded-md text-[#161e19] tabular-nums"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="modal-event-date" className="block text-xs font-medium text-[#4d5851] mb-1.5">
                    Preferred date
                  </label>
                  <input
                    id="modal-event-date"
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#cfd5cb] rounded-md text-[#161e19] tabular-nums"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="modal-name" className="block text-xs font-medium text-[#4d5851] mb-1.5">
                  Full name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#cfd5cb] rounded-md text-[#161e19]"
                />
              </div>
              <div>
                <label htmlFor="modal-phone" className="block text-xs font-medium text-[#4d5851] mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+27 ..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#cfd5cb] rounded-md text-[#161e19] tabular-nums"
                />
              </div>
            </div>

            <div>
              <label htmlFor="modal-email" className="block text-xs font-medium text-[#4d5851] mb-1.5">
                Email address
              </label>
              <input
                id="modal-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#cfd5cb] rounded-md text-[#161e19]"
              />
            </div>

            <div>
              <label htmlFor="modal-notes" className="block text-xs font-medium text-[#4d5851] mb-1.5">
                Special requests (optional)
              </label>
              <textarea
                id="modal-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  mode === 'stay'
                    ? 'Late check-in, shuttle request, dietary needs...'
                    : 'Catering style, seating layout, room block needs...'
                }
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#cfd5cb] rounded-md text-[#161e19]"
              />
            </div>

            {mode === 'stay' && (
              <div className="flex items-baseline justify-between pt-3 border-t border-[#e8ebe6]">
                <div>
                  <p className="text-xs text-[#68746c]">
                    Estimated total · {nights} night{nights > 1 ? 's' : ''}
                  </p>
                  <p className="text-[11px] text-[#68746c]">
                    Final seasonal rate confirmed by reception
                  </p>
                </div>
                <p className="font-serif text-3xl font-medium text-[#161e19] tabular-nums">
                  R{estimatedTotal}
                </p>
              </div>
            )}

            {error && (
              <p role="alert" className="text-sm font-medium text-[#8b2c2c] bg-[#fbeeee] px-3.5 py-2.5 rounded-md">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-md bg-[#1d4432] text-white text-sm font-medium hover:bg-[#143224] transition-colors"
            >
              {mode === 'stay' ? 'Prepare Reservation Inquiry' : 'Prepare Event Inquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
