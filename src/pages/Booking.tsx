import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import cricket from "@/assets/turf-cricket.jpeg";
import football from "@/assets/turf-football.jpeg";
import cricketMorning from "@/assets/cricket-morning.jpeg";
import cricketAfternoon from "@/assets/cricket-afternoon.jpeg";
import cricketNight from "@/assets/cricket-night.jpeg";
import footballMorning from "@/assets/football-morning.jpeg";
import footballAfternoon from "@/assets/football-afternoon.jpeg";
import footballEvening from "@/assets/football-evening.jpeg";
import Navbar from "@/components/Navbar";
import BookingModal from "@/components/BookingModal";

type Slot = {
  id: string;
  label: string;
  time: string;
  price: number;
  img: string;
};

const memberships = [
  { tier: "Silver", games: 8, price: 6000 },
  { tier: "Gold", games: 12, price: 8500 },
];

const turfMeta: Record<string, { title: string; img: string; weekday: Slot[]; weekend: Slot[] }> = {
  cricket: {
    title: "Cricket Turf",
    img: cricket,
    weekday: [
      { id: "wd-morning", label: "Morning", time: "6 - 10 AM", price: 800, img: cricketMorning },
      { id: "wd-afternoon", label: "Afternoon", time: "10 AM - 5 PM", price: 600, img: cricketAfternoon },
      { id: "wd-evening", label: "Evening", time: "5 - 10 PM", price: 1000, img: cricketNight },
    ],
    weekend: [
      { id: "we-day", label: "Day Time", time: "6 AM - 5 PM", price: 1000, img: cricketAfternoon },
      { id: "we-night", label: "Evening / Night", time: "5 - 11 PM", price: 1200, img: cricketNight },
    ],
  },
  football: {
    title: "Football Turf",
    img: football,
    weekday: [
      { id: "wd-morning", label: "Morning", time: "6 - 10 AM", price: 800, img: footballMorning },
      { id: "wd-afternoon", label: "Afternoon", time: "10 AM - 5 PM", price: 600, img: footballAfternoon },
      { id: "wd-evening", label: "Evening", time: "5 - 10 PM", price: 1000, img: footballEvening },
    ],
    weekend: [
      { id: "we-day", label: "Day Time", time: "6 AM - 5 PM", price: 1000, img: footballAfternoon },
      { id: "we-night", label: "Evening / Night", time: "5 - 11 PM", price: 1200, img: footballEvening },
    ],
  },
};

const Booking = () => {
  const { turf } = useParams();
  const meta = turf ? turfMeta[turf] : undefined;
  const [activeSlot, setActiveSlot] = useState<{ label: string; time: string; price: number } | null>(null);

  if (!meta) return <Navigate to="/" replace />;

  const openModal = (label: string, time: string, price: number) =>
    setActiveSlot({ label, time, price });

  const SlotCard = ({ slot }: { slot: Slot }) => (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-500 hover:-translate-y-1 border border-border">
      <div className="aspect-[4/3] relative overflow-hidden">
        <img
          src={slot.img}
          alt={`${meta.title} ${slot.label}`}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
        <div className="absolute bottom-4 left-0 right-0 text-center text-primary-foreground z-10">
          <div className="font-bold text-2xl tracking-wide drop-shadow-lg">{slot.label}</div>
        </div>
      </div>
      <div className="p-6 text-center">
        <div className="text-xs font-light text-muted-foreground/80 tracking-wide mb-1">
          {slot.time}
        </div>
        <div className="font-bold text-3xl text-primary mb-4">
          ₹{slot.price}
          <span className="text-sm font-normal text-muted-foreground"> / hr</span>
        </div>
        <button
          onClick={() => openModal(slot.label, slot.time, slot.price)}
          className="btn-red w-full"
        >
          Book Slot
        </button>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-12 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-secondary to-background">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary hover:text-[hsl(var(--red-darker))] font-semibold mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] items-start">
            <div>
              <span className="text-primary font-semibold tracking-widest text-sm uppercase">
                Official Price List
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mt-3">
                {meta.title} <span className="text-primary italic">Booking</span>
              </h1>
              <p className="text-muted-foreground mt-3 max-w-2xl">
                Pick your slot below. Tap "Book Slot" to enter your details — we'll confirm instantly.
              </p>
            </div>
            <div className="rounded-3xl border border-primary/10 bg-primary/5 p-4 text-sm text-primary-foreground max-w-md shadow-sm shadow-black/5">
              <p className="font-semibold text-primary mb-1">Important turf notice</p>
              <p className="leading-6 text-sm text-foreground/90">
                Turf is unavailable at 6 AM to 8 AM at morning due to group fitness and 3.30 PM to 5.30 PM at evening due to football coaching and 6.00 PM to 8 PM at evening due to kids dance ,only on Monday, Wednesday, and Friday .Kindly Choose some alternative time
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">
              Monday – Friday <span className="text-primary italic">Pricing</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {meta.weekday.map((s) => (
              <SlotCard key={s.id} slot={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding py-12 md:py-16 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">
              Saturday & Sunday <span className="text-primary italic">Pricing</span>
            </h2>
            <p className="text-primary font-semibold mt-3 tracking-wide">
              👉 No discounts on weekends
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {meta.weekend.map((s) => (
              <SlotCard key={s.id} slot={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding py-12 md:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-primary font-semibold tracking-widest text-sm uppercase">
              Exclusive Plans
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Membership <span className="text-primary italic">Plans</span>
            </h2>
            <p className="text-muted-foreground mt-2">Valid for one month from purchase.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {memberships.map((m) => (
              <div
                key={m.tier}
                className="relative bg-card rounded-3xl p-8 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all border-2 border-border hover:border-primary"
              >
                {m.tier === "Gold" && (
                  <div className="absolute -top-3 right-6 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Best Value
                  </div>
                )}
                <div className="flex items-baseline justify-between mb-4">
                  <h3 className="text-3xl font-bold">{m.tier}</h3>
                  <div className="text-3xl font-bold text-primary">₹{m.price}</div>
                </div>
                <p className="text-muted-foreground mb-6">
                  {m.games} games / month — flexible booking
                </p>
                <button
                  onClick={() => openModal(`${m.tier} Plan`, `${m.games} games / month`, m.price)}
                  className="btn-red w-full"
                >
                  Book {m.tier} Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingModal
        open={activeSlot !== null}
        onOpenChange={(o) => !o && setActiveSlot(null)}
        turfName={meta.title}
        slotLabel={activeSlot?.label}
        slotTime={activeSlot?.time}
        price={activeSlot?.price}
      />
    </main>
  );
};

export default Booking;
