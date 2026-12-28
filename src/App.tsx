import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Phone,
  Mail,
  Clock,
  MapPin,
  Users,
  BedDouble,
  Check,
  UtensilsCrossed,
  Waves,
  Car,
} from 'lucide-react';
import {
  DINING_HIGHLIGHTS,
  EVENT_OFFERINGS,
  GROUNDS_AMENITIES,
  GUEST_REVIEWS,
  IMAGES,
  LANDMARKS,
  PLATFORM_SCORES,
  PROPERTY_INFO,
  ROOMS,
  type RoomCategory,
  type RoomType,
} from './data/guestHouseData';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { LocationMap } from './components/LocationMap';
import { StandardRoomBlueprint } from './components/StandardRoomBlueprint';
import { RoomDetailModal } from './components/RoomDetailModal';
import {
  BookingModal,
  type InquiryMode,
  type SavedInquiry,
} from './components/BookingModal';

const STORAGE_KEY = 'revival_guesthouse_latest_inquiry';

function getDateOffset(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

export default function App() {
  // Quick availability bar state
  const [barCheckIn, setBarCheckIn] = useState(() => getDateOffset(1));
  const [barCheckOut, setBarCheckOut] = useState(() => getDateOffset(2));
  const [barGuests, setBarGuests] = useState(2);
  const [barRoomId, setBarRoomId] = useState('deluxe-double');

  // Room filter
  const [roomFilter, setRoomFilter] = useState<RoomCategory>('all');

  // Modals
  const [detailRoom, setDetailRoom] = useState<RoomType | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingMode, setBookingMode] = useState<InquiryMode>('stay');
  const [bookingRoomId, setBookingRoomId] = useState('deluxe-double');

  // Latest saved inquiry (persisted locally for guest convenience)
  const [latestInquiry, setLatestInquiry] = useState<SavedInquiry | null>(null);

  // Direct contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setLatestInquiry(JSON.parse(raw) as SavedInquiry);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const handleInquirySaved = (inquiry: SavedInquiry) => {
    setLatestInquiry(inquiry);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiry));
    } catch {
      // Ignore storage write errors
    }
  };

  const openBooking = (mode: InquiryMode = 'stay', roomId?: string) => {
    setBookingMode(mode);
    setBookingRoomId(roomId || barRoomId);
    setBookingOpen(true);
  };

  const filteredRooms = useMemo(() => {
    if (roomFilter === 'all') return ROOMS;
    return ROOMS.filter((r) => r.category === roomFilter);
  }, [roomFilter]);

  const photoRooms = filteredRooms.filter((r) => Boolean(r.image));
  const valueRoom = filteredRooms.find((r) => !r.image);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactError('');
    if (contactName.trim().length < 2) {
      setContactError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (contactMessage.trim().length < 6) {
      setContactError('Please share a brief message about your stay or event.');
      return;
    }
    setContactSubmitted(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#f8f9f7] text-[#161e19]">
      <Header onOpenBooking={() => openBooking('stay')} />

      <main>
        {/* 1. Full-Bleed Editorial Hero */}
        <section className="relative min-h-[580px] lg:min-h-[680px] flex flex-col justify-end overflow-hidden bg-[#161e19]">
          <ResilientImage
            src={IMAGES.hero}
            alt="Revival Guest House courtyard with outdoor swimming pool, sun loungers, and dining veranda in Stilfontein"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Measured scrim for >= 4.5:1 text legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/38 to-black/25"
          />

          <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-10 pt-32 pb-14 lg:pb-16">
            <p className="text-xs sm:text-sm font-medium text-white/90 tracking-wide mb-3">
              2 Kowie Street · Corner of N12 &amp; Kowie · Stilfontein &amp; Klerksdorp
            </p>
            <h1 className="font-serif text-[clamp(2.4rem,4.8vw,4.1rem)] font-medium leading-[1.06] text-white max-w-3xl">
              Rest comfortably between Stilfontein and Klerksdorp
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/90 max-w-xl leading-relaxed">
              Air-conditioned rooms, an on-site African kitchen, outdoor pool, hot tub, and braai terrace right off the N12 in the City of Matlosana.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => openBooking('stay')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-white text-[#161e19] text-sm font-medium hover:bg-[#eff2ed] transition-colors whitespace-nowrap shrink-0"
              >
                Reserve a Room
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#rooms"
                className="text-sm font-medium text-white hover:opacity-80 underline underline-offset-4 whitespace-nowrap shrink-0 transition-opacity"
              >
                Explore Rooms &amp; Rates
              </a>
            </div>
          </div>
        </section>

        {/* Full-Width Quick Reservation Bar */}
        <section aria-label="Quick availability check" className="bg-white border-b border-[#dfe3dc]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                openBooking('stay', barRoomId);
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
            >
              <div>
                <label
                  htmlFor="bar-checkin"
                  className="block text-xs font-medium text-[#4d5851] mb-1.5"
                >
                  Check-in
                </label>
                <input
                  id="bar-checkin"
                  type="date"
                  value={barCheckIn}
                  onChange={(e) => setBarCheckIn(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#f8f9f7] border border-[#dfe3dc] rounded-md text-[#161e19] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="bar-checkout"
                  className="block text-xs font-medium text-[#4d5851] mb-1.5"
                >
                  Check-out
                </label>
                <input
                  id="bar-checkout"
                  type="date"
                  value={barCheckOut}
                  min={barCheckIn}
                  onChange={(e) => setBarCheckOut(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#f8f9f7] border border-[#dfe3dc] rounded-md text-[#161e19] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="bar-room"
                  className="block text-xs font-medium text-[#4d5851] mb-1.5"
                >
                  Room preference
                </label>
                <select
                  id="bar-room"
                  value={barRoomId}
                  onChange={(e) => setBarRoomId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#f8f9f7] border border-[#dfe3dc] rounded-md text-[#161e19]"
                >
                  {ROOMS.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name} (R{room.rateFrom}+)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="bar-guests"
                  className="block text-xs font-medium text-[#4d5851] mb-1.5"
                >
                  Guests
                </label>
                <select
                  id="bar-guests"
                  value={barGuests}
                  onChange={(e) => setBarGuests(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#f8f9f7] border border-[#dfe3dc] rounded-md text-[#161e19] tabular-nums"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full px-5 py-2.5 h-[42px] rounded-md bg-[#1d4432] text-white text-sm font-medium hover:bg-[#143224] transition-colors whitespace-nowrap shrink-0"
              >
                Check Rates &amp; Inquire
              </button>
            </form>

            {latestInquiry && (
              <div className="mt-4 pt-3 border-t border-[#e8ebe6] flex flex-wrap items-center justify-between gap-3 text-xs text-[#4d5851]">
                <span>
                  Recent inquiry saved on this device:{' '}
                  <strong className="text-[#161e19] tabular-nums">
                    {latestInquiry.reference}
                  </strong>{' '}
                  · {latestInquiry.roomName} ({latestInquiry.checkIn})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setLatestInquiry(null);
                    try {
                      localStorage.removeItem(STORAGE_KEY);
                    } catch {
                      // ignore
                    }
                  }}
                  className="text-[#1d4432] hover:underline font-medium"
                >
                  Dismiss
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 2. Property Overview & Key Distances */}
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#4d5851] mb-3">
                Stilfontein · City of Matlosana
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#161e19]">
                Easy highway access, quiet Highveld hospitality
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base text-[#4d5851] leading-relaxed max-w-2xl">
                Positioned at the corner of the N12 and Kowie Street in Stilfontein, Revival Guest House welcomes business travellers, families visiting Klerksdorp, and groups hosting celebrations. Everything you need sits on one secure property: restful rooms, fresh African cooking, a swimming pool with hot tub, and private gated parking.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#dfe3dc]">
                {LANDMARKS.map((item) => (
                  <div key={item.name}>
                    <p className="font-serif text-3xl font-medium text-[#161e19] tabular-nums">
                      {item.distance}
                    </p>
                    <p className="text-xs font-medium text-[#2e3932] mt-1">{item.name}</p>
                    <p className="text-xs text-[#68746c] mt-0.5 leading-snug">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Accommodations */}
        <section id="rooms" className="bg-[#f0f2ee] border-y border-[#dfe3dc] scroll-mt-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-medium text-[#4d5851] mb-2">Accommodations</p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#161e19]">
                  Rooms tailored for restful nights
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#4d5851] max-w-xl">
                  Guide rates start from R350 per night. Check-in is {PROPERTY_INFO.checkIn} and check-out is {PROPERTY_INFO.checkOut}.
                </p>
              </div>

              {/* Interactive segmented filter */}
              <div
                className="inline-flex items-center p-1 bg-white border border-[#dfe3dc] rounded-lg self-start md:self-auto"
                role="tablist"
                aria-label="Filter room categories"
              >
                {(
                  [
                    { id: 'all', label: 'All Rooms' },
                    { id: 'couples', label: 'Solo & Couples' },
                    { id: 'family', label: 'Family & Groups' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={roomFilter === tab.id}
                    onClick={() => setRoomFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      roomFilter === tab.id
                        ? 'bg-[#1d4432] text-white'
                        : 'text-[#4d5851] hover:text-[#161e19]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Featured photographic room cards */}
            {photoRooms.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-7 ${
                  photoRooms.length === 1
                    ? 'lg:grid-cols-1 max-w-2xl'
                    : photoRooms.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {photoRooms.map((room) => (
                  <article
                    key={room.id}
                    className="bg-white border border-[#dfe3dc] rounded-xl overflow-hidden flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setDetailRoom(room)}
                      className="group relative aspect-[4/3] w-full overflow-hidden bg-[#e9efe9] text-left"
                      aria-label={`View details for ${room.name}`}
                    >
                      <ResilientImage
                        src={room.image!}
                        alt={`${room.name} interior at Revival Guest House`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackTitle={room.name}
                      />
                    </button>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <p className="text-xs text-[#68746c] mb-1">
                          {room.sizeNote} · {room.bathInfo}
                        </p>
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-serif text-2xl font-medium text-[#161e19]">
                            {room.name}
                          </h3>
                          <span className="text-sm font-medium text-[#161e19] tabular-nums whitespace-nowrap shrink-0">
                            From R{room.rateFrom}
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm text-[#4d5851] leading-relaxed">
                          {room.summary}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4d5851]">
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-[#1d4432]" aria-hidden="true" />
                            Up to {room.maxGuests}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <BedDouble className="w-3.5 h-3.5 text-[#1d4432]" aria-hidden="true" />
                            {room.bedConfig}
                          </span>
                        </div>

                        <p className="mt-3 text-xs text-[#68746c]">
                          {room.highlights.join(' · ')}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#e8ebe6] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => openBooking('stay', room.id)}
                          className="inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1d4432] hover:bg-[#143224] rounded-md transition-colors whitespace-nowrap shrink-0"
                        >
                          Reserve Room
                        </button>
                        <button
                          type="button"
                          onClick={() => setDetailRoom(room)}
                          className="text-xs sm:text-sm font-medium text-[#1d4432] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Value Room architectural schematic card */}
            {valueRoom && (
              <div className="mt-7">
                <StandardRoomBlueprint
                  room={valueRoom}
                  onViewDetails={setDetailRoom}
                  onBookRoom={(r) => openBooking('stay', r.id)}
                />
              </div>
            )}
          </div>
        </section>

        {/* 4. On-Site Dining */}
        <section id="dining" className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24 scroll-mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 overflow-hidden rounded-xl border border-[#dfe3dc] bg-[#e9efe9]">
              <ResilientImage
                src={IMAGES.dining}
                alt="Freshly prepared African cuisine served outdoors on the Revival Guest House veranda"
                className="w-full h-full min-h-[300px] lg:min-h-[460px] object-cover"
                fallbackTitle="On-Site African Restaurant"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#4d5851] mb-2">
                01. Dining &amp; Kitchen
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#161e19]">
                African dishes, hearty breakfasts, and weekend braais
              </h2>
              <p className="mt-4 text-base text-[#4d5851] leading-relaxed">
                Skip the evening drive back into town. Our on-site kitchen prepares familiar South African and continental favourites throughout the day, alongside an outdoor fireplace and barbecue terrace made for relaxed company.
              </p>

              <div className="mt-8 divide-y divide-[#dfe3dc] border-y border-[#dfe3dc]">
                {DINING_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-sans text-sm sm:text-base font-semibold text-[#161e19]">
                        {item.title}
                      </h3>
                      <span className="text-xs text-[#68746c] whitespace-nowrap shrink-0">
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#4d5851] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => openBooking('event')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1d4432] text-white text-sm font-medium hover:bg-[#143224] transition-colors whitespace-nowrap shrink-0"
                >
                  <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                  Inquire About Group Dining
                </button>
                <span className="text-xs text-[#68746c]">Room service available on request</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Pool, Jacuzzi & Grounds */}
        <section id="grounds" className="bg-[#161e19] text-white scroll-mt-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium text-[#cfd6d0] mb-2">
                02. Pool, Jacuzzi &amp; Grounds
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-white">
                Unwind around the pool after a long drive
              </h2>
              <p className="mt-3 text-base text-[#cfd6d0] leading-relaxed">
                Whether cooling off in the afternoon sun or soaking in the hot tub at dusk, the courtyard and gardens give guests room to slow down.
              </p>
            </div>

            <div className="aspect-[16/9] max-h-[520px] w-full overflow-hidden rounded-xl border border-white/15 bg-[#1f2923]">
              <ResilientImage
                src={IMAGES.poolTwilight}
                alt="Evening twilight view of the illuminated swimming pool, hot tub jacuzzi, and stone outdoor braai fireplace"
                className="w-full h-full object-cover"
                fallbackTitle="Pool, Hot Tub & Braai Terrace"
              />
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7 pt-8 border-t border-white/15">
              {GROUNDS_AMENITIES.map((amenity) => (
                <div key={amenity.name}>
                  <h3 className="font-sans text-base font-semibold text-white">{amenity.name}</h3>
                  <p className="mt-1.5 text-sm text-[#cfd6d0] leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Events, Conferences & Gatherings */}
        <section id="events" className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24 scroll-mt-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#dfe3dc]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#4d5851] mb-2">
                03. Conferences &amp; Celebrations
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#161e19]">
                Space to meet, celebrate, and stay together
              </h2>
              <p className="mt-3 text-base text-[#4d5851] leading-relaxed">
                With on-site catering, overnight rooms, and ample secure parking right off the N12, Revival Guest House hosts corporate gatherings, weddings, and private functions across Stilfontein and Klerksdorp.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openBooking('event')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#1d4432] text-white text-sm font-medium hover:bg-[#143224] transition-colors self-start lg:self-auto whitespace-nowrap shrink-0"
            >
              Request Event Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#dfe3dc] border-b border-[#dfe3dc]">
            {EVENT_OFFERINGS.map((event) => (
              <div
                key={event.index}
                className="py-8 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="font-serif text-2xl text-[#9a7b3e] tabular-nums">
                    {event.index}.
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#161e19]">
                    {event.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#68746c]">{event.capacity}</p>
                  <p className="mt-3 text-sm text-[#4d5851] leading-relaxed">{event.detail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openBooking('event')}
                  className="text-sm font-medium text-[#1d4432] hover:underline underline-offset-4 self-start"
                >
                  Ask about dates
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Guest Reflections (Claim-to-Proof) */}
        <section className="bg-[#f0f2ee] border-y border-[#dfe3dc]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-medium text-[#4d5851] mb-2">Guest Reflections</p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#161e19]">
                  Appreciated for warmth, cleanliness, and value
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-8">
                {PLATFORM_SCORES.map((entry) => (
                  <div key={entry.platform}>
                    <p className="font-serif text-2xl sm:text-3xl font-medium text-[#161e19] tabular-nums leading-none">
                      {entry.score}
                    </p>
                    <p className="text-xs text-[#4d5851] mt-1">{entry.platform}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GUEST_REVIEWS.map((review) => (
                <figure
                  key={review.author}
                  className="bg-white border border-[#dfe3dc] rounded-xl p-6 flex flex-col justify-between gap-5"
                >
                  <blockquote className="text-sm sm:text-base text-[#2e3932] leading-relaxed">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="pt-4 border-t border-[#e8ebe6] flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#161e19]">{review.author}</p>
                      <p className="text-xs text-[#68746c]">{review.stayContext}</p>
                    </div>
                    <span className="text-xs font-medium text-[#4d5851] tabular-nums whitespace-nowrap">
                      {review.platform} · {review.score}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Location, Directions & Direct Contact */}
        <section id="location" className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24 scroll-mt-16">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-medium text-[#4d5851] mb-2">Location &amp; Contact</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#161e19]">
              Find us right off the N12 in Stilfontein
            </h2>
            <p className="mt-3 text-base text-[#4d5851] leading-relaxed">
              Reach reception directly for room availability, extended corporate stays, group bookings, or local shuttle transfers between Stilfontein and Klerksdorp.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left column: Map + contact list */}
            <div className="lg:col-span-7 space-y-6">
              <LocationMap />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161e19]">
                    <Phone className="w-3.5 h-3.5 text-[#1d4432]" aria-hidden="true" />
                    Telephone
                  </p>
                  <p className="text-sm text-[#4d5851] tabular-nums">
                    <a
                      href={PROPERTY_INFO.phoneLandlineHref}
                      className="hover:text-[#1d4432] hover:underline block"
                    >
                      {PROPERTY_INFO.phoneLandline}
                    </a>
                    <a
                      href={PROPERTY_INFO.phoneMobileHref}
                      className="hover:text-[#1d4432] hover:underline block mt-0.5"
                    >
                      {PROPERTY_INFO.phoneMobile}
                    </a>
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161e19]">
                    <Mail className="w-3.5 h-3.5 text-[#1d4432]" aria-hidden="true" />
                    Email
                  </p>
                  <a
                    href={`mailto:${PROPERTY_INFO.email}`}
                    className="text-sm text-[#4d5851] hover:text-[#1d4432] hover:underline break-all"
                  >
                    {PROPERTY_INFO.email}
                  </a>
                </div>

                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161e19]">
                    <Clock className="w-3.5 h-3.5 text-[#1d4432]" aria-hidden="true" />
                    Hours
                  </p>
                  <p className="text-sm text-[#4d5851] tabular-nums">
                    In: {PROPERTY_INFO.checkIn}
                    <br />
                    Out: {PROPERTY_INFO.checkOut}
                  </p>
                </div>
              </div>
            </div>

            {/* Right column: Direct Message Form */}
            <div className="lg:col-span-5 bg-white border border-[#dfe3dc] rounded-xl p-6 sm:p-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#161e19]">
                Send a quick message
              </h3>
              <p className="mt-1.5 text-sm text-[#4d5851]">
                Have a question about rooms, breakfast, parking, or hosting an event?
              </p>

              {contactSubmitted ? (
                <div className="mt-6 space-y-4">
                  <div className="p-4 rounded-lg bg-[#e9efe9] text-[#1d4432] flex items-start gap-2.5">
                    <Check className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-sm">
                      <p className="font-semibold">Message ready to send</p>
                      <p className="mt-1 text-[#2e483b]">
                        Thanks, {contactName}. Click below to forward your note directly to {PROPERTY_INFO.email}.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`mailto:${PROPERTY_INFO.email}?subject=${encodeURIComponent(
                        `Website Inquiry from ${contactName}`,
                      )}&body=${encodeURIComponent(
                        `Name: ${contactName}\nEmail: ${contactEmail}\nPhone: ${contactPhone}\n\n${contactMessage}`,
                      )}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#1d4432] text-white text-sm font-medium hover:bg-[#143224] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setContactSubmitted(false);
                        setContactMessage('');
                      }}
                      className="px-4 py-2.5 text-sm font-medium text-[#4d5851] hover:text-[#161e19]"
                    >
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="mt-6 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#4d5851] mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#f8f9f7] border border-[#dfe3dc] rounded-md text-[#161e19]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#4d5851] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#f8f9f7] border border-[#dfe3dc] rounded-md text-[#161e19]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-[#4d5851] mb-1.5"
                      >
                        Phone (optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="+27 ..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#f8f9f7] border border-[#dfe3dc] rounded-md text-[#161e19] tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#4d5851] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Dates, number of guests, or event details..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#f8f9f7] border border-[#dfe3dc] rounded-md text-[#161e19]"
                    />
                  </div>

                  {contactError && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-[#8b2c2c] bg-[#fbeeee] px-3.5 py-2.5 rounded-md"
                    >
                      {contactError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 px-5 rounded-md bg-[#1d4432] text-white text-sm font-medium hover:bg-[#143224] transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              )}

              <div className="mt-6 pt-5 border-t border-[#e8ebe6] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#68746c]">
                <span className="inline-flex items-center gap-1.5">
                  <Waves className="w-3.5 h-3.5 text-[#1d4432]" aria-hidden="true" />
                  Pool &amp; hot tub
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-[#1d4432]" aria-hidden="true" />
                  Free gated parking
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1d4432]" aria-hidden="true" />
                  N12 access
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#f0f2ee] border-t border-[#dfe3dc]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="font-serif text-2xl font-semibold text-[#161e19]">
              {PROPERTY_INFO.name}
            </p>
            <p className="mt-1 text-sm text-[#4d5851]">
              {PROPERTY_INFO.addressLine1}, {PROPERTY_INFO.addressLine2}, {PROPERTY_INFO.town}
            </p>
            <p className="mt-1 text-xs text-[#68746c] tabular-nums">
              {PROPERTY_INFO.phoneLandline} · {PROPERTY_INFO.phoneMobile} · {PROPERTY_INFO.email}
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-3">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#4d5851]">
              <a href="#rooms" className="hover:text-[#161e19]">Rooms</a>
              <a href="#dining" className="hover:text-[#161e19]">Dining</a>
              <a href="#grounds" className="hover:text-[#161e19]">Pool &amp; Grounds</a>
              <a href="#events" className="hover:text-[#161e19]">Events</a>
              <a href="#location" className="hover:text-[#161e19]">Location</a>
            </nav>
            <p className="text-xs text-[#68746c]">
              © {new Date().getFullYear()} {PROPERTY_INFO.name}. {PROPERTY_INFO.region}.
            </p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <RoomDetailModal
        room={detailRoom}
        onClose={() => setDetailRoom(null)}
        onReserve={(room) => openBooking('stay', room.id)}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialMode={bookingMode}
        initialRoomId={bookingRoomId}
        initialCheckIn={barCheckIn}
        initialCheckOut={barCheckOut}
        initialGuests={barGuests}
        onClose={() => setBookingOpen(false)}
        onInquirySaved={handleInquirySaved}
      />
    </div>
  );
}
