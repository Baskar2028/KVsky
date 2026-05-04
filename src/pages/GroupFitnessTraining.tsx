import { Link } from "react-router-dom";
import { ArrowLeft, Dumbbell, HeartPulse, Phone, Users2 } from "lucide-react";
import img1 from "@/assets/img1.jpeg";
import Navbar from "@/components/Navbar";

const highlights = [
  "Improve endurance, stamina & fitness",
  "Build strength using bodyweight",
  "Fat loss & body toning",
  "Beginner friendly",
  "Group motivation, better results",
];

const GroupFitnessTraining = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary to-background py-24">
        <div className="absolute inset-0 opacity-10">
          <img src={img1} alt="Group fitness training" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/35" />
        </div>

        <div className="relative max-w-7xl mx-auto px-8 lg:px-14">
          <Link
            to="/#turfs"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-foreground font-semibold mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Return
          </Link>

          <div className="rounded-[2rem] border border-primary/10 bg-card/95 p-10 shadow-2xl shadow-black/10 backdrop-blur-xl">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_1.1fr] items-center">
              <div>
                <span className="text-primary uppercase tracking-[0.35em] text-sm font-semibold">
                  Group Fitness Training
                </span>
                <h1 className="mt-4 text-5xl md:text-6xl font-bold leading-tight">
                  Train together, push harder, and reach your fitness goals faster.
                </h1>
                <p className="mt-6 text-muted-foreground leading-relaxed text-xl">
                  A complete group fitness experience built around endurance, strength and team energy.
                </p>

                <div className="mt-10 grid gap-6 sm:grid-cols-3 items-stretch">
                  <div className="rounded-[2rem] bg-primary/5 border border-primary/20 p-8 shadow-sm min-h-[220px] flex flex-col justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">Session timings</p>
                      <p className="mt-4 text-2xl font-semibold">6:00 AM – 7:00 AM</p>
                      <p className="mt-3 text-2xl font-semibold">7:00 AM – 8:00 AM</p>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">Two strong morning sessions for full-body fitness.</p>
                  </div>
                  <div className="rounded-[2rem] bg-primary/5 border border-primary/20 p-8 shadow-sm min-h-[220px] flex flex-col justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">Days</p>
                      <p className="mt-4 text-2xl font-semibold">Mon · Wed · Fri</p>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">Three high-energy group workouts each week.</p>
                  </div>
                  <div className="rounded-[2rem] bg-primary/5 border border-primary/20 p-8 shadow-sm min-h-[220px] flex flex-col justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">Contact</p>
                      <p className="mt-4 text-2xl font-semibold">+918197
                        927858</p>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">Book your spot instantly with a call.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] overflow-hidden border border-border shadow-xl">
                <img src={img1} alt="Fitness training" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16 lg:px-12">
        <div className="mb-10 text-center">
          <span className="text-primary font-semibold tracking-widest uppercase text-sm">
            Why this program works
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">
            Built for energy, endurance, and lasting progress.
          </h2>
        </div>

        <div className="flex flex-col gap-4 overflow-x-auto lg:flex-row lg:items-stretch lg:justify-between">
          {highlights.map((item, index) => (
            <div
              key={item}
              className="min-w-[250px] rounded-3xl border border-border bg-secondary/70 p-6 shadow-sm text-center transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                {index % 2 === 0 ? <Dumbbell className="w-5 h-5" /> : <Users2 className="w-5 h-5" />}
              </div>
              <p className="text-base font-semibold leading-7">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-xl">
            <div className="inline-flex items-center gap-3 text-primary font-semibold uppercase tracking-[0.35em] text-xs mb-4">
              <HeartPulse className="w-4 h-4" /> Core focus
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Functional bodyweight workouts, agility drills and group circuits designed to boost stamina and tone the whole body.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 shadow-xl">
            <div className="inline-flex items-center gap-3 text-primary font-semibold uppercase tracking-[0.35em] text-xs mb-4">
              <Users2 className="w-4 h-4" /> Team energy
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Train with peers, stay motivated, and enjoy the accountability that comes from moving together toward better fitness.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 shadow-xl">
            <div className="inline-flex items-center gap-3 text-primary font-semibold uppercase tracking-[0.35em] text-xs mb-4">
              <Dumbbell className="w-4 h-4" /> Results-driven
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Every session includes strength, endurance and mobility work so you feel the gains from day one.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default GroupFitnessTraining;
