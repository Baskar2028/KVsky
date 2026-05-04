import { Link } from "react-router-dom";
import { ArrowLeft, Phone } from "lucide-react";
import img1png from "@/assets/img1.png";
import Navbar from "@/components/Navbar";

const FootballCoaching = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-background to-background pb-16">
        <div className="absolute inset-0 opacity-20">
          <img src={img1png} alt="Football coaching" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-8 py-24 lg:px-14">
          <Link
            to="/#turfs"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-foreground font-semibold mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Return
          </Link>

          <div className="rounded-[2rem] border border-primary/10 bg-card/95 backdrop-blur-xl p-10 shadow-2xl shadow-black/10">
            <div className="grid gap-10 lg:grid-cols-[1.4fr_1.1fr] items-center">
              <div>
                <span className="text-primary uppercase tracking-[0.35em] text-sm font-semibold">
                  Football Coaching
                </span>
                <h1 className="mt-4 text-5xl md:text-6xl font-bold leading-tight">
                  Build skill, speed, and confidence with expert football training.
                </h1>
                <p className="mt-6 text-muted-foreground leading-relaxed text-xl">
                  Our football coaching sessions are tailored for young athletes and weekend players who want real improvement in technique, fitness and match awareness.
                </p>

                <div className="mt-10 grid gap-6 sm:grid-cols-2 items-stretch">
                  <div className="rounded-3xl border border-border bg-secondary/80 p-8 shadow-sm min-h-[220px] flex flex-col justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Venue</p>
                      <p className="mt-3 text-2xl font-semibold">KV Sky Turf</p>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">Premium all-weather turf with match-ready lighting.</p>
                  </div>
                  <div className="rounded-3xl border border-border bg-secondary/80 p-8 shadow-sm min-h-[220px] flex flex-col justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Training days</p>
                      <p className="mt-3 text-2xl font-semibold">Mon · Wed · Fri</p>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">Three focused sessions every week.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-5 rounded-[2rem] border border-primary/20 bg-primary/5 p-8 shadow-lg">
                <div className="rounded-[2rem] bg-gradient-to-r from-primary to-primary/80 p-8 text-white shadow-xl min-h-[230px]">
                  <p className="text-sm uppercase tracking-[0.35em] font-semibold">Training schedule</p>
                  <div className="mt-6 space-y-5">
                    <div>
                      <p className="text-base uppercase tracking-[0.2em] text-primary/90">Session 1</p>
                      <h2 className="mt-2 text-4xl font-bold">3:30 pm – 4:30 pm</h2>
                    </div>
                    <div>
                      <p className="text-base uppercase tracking-[0.2em] text-primary/90">Session 2</p>
                      <h2 className="mt-2 text-4xl font-bold">4:30 pm – 5:30 pm</h2>
                    </div>
                  </div>
                </div>

                <div className="rounded-[2rem] bg-background p-8 shadow-inner border border-border min-h-[220px]">
                  <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">Program rhythm</p>
                  <p className="mt-5 text-3xl font-semibold">
                    <span className="font-bold">Weekly 3 sessions</span>
                  </p>
                  <p className="mt-2 text-3xl font-semibold">Monthly 12 sessions</p>
                  <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                    Consistent training keeps progress sharp and guarantees stronger football skills each week.
                  </p>
                </div>

                <div className="rounded-[2rem] bg-secondary p-8 shadow-inner border border-border text-primary min-h-[220px]">
                  <p className="text-sm uppercase tracking-[0.35em] font-semibold">More to know</p>
                  <div className="mt-5 flex flex-col gap-4">
                    <div className="flex items-center gap-3 text-2xl font-semibold">
                      <Phone className="w-5 h-5 text-primary" />
                      <span>+91 81979 87858</span>
                    </div>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      Reach out to reserve your training slot and get the latest timetable for the season.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-2 items-center">
          <div className="rounded-[2rem] bg-card p-8 shadow-xl border border-border">
            <h2 className="text-3xl font-bold">Training highlights</h2>
            <ul className="mt-6 space-y-4 text-muted-foreground">
              <li className="rounded-3xl border border-border bg-secondary/70 p-5">High intensity ball drills with tactical focus.</li>
              <li className="rounded-3xl border border-border bg-secondary/70 p-5">Skill development, passing, dribbling and shooting practice.</li>
              <li className="rounded-3xl border border-border bg-secondary/70 p-5">Small-sided games for match awareness and quick decision-making.</li>
            </ul>
          </div>

          <div className="rounded-[2rem] overflow-hidden border border-border shadow-xl">
            <img
              src={img1png}
              alt="Football coaching overview"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default FootballCoaching;
