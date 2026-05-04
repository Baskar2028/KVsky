import { Link } from "react-router-dom";
import { ArrowLeft, Music, Phone, Sparkles } from "lucide-react";
import img2 from "@/assets/img2.jpeg";
import Navbar from "@/components/Navbar";

const KidsDanceClasses = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-background to-background py-24">
        <div className="absolute inset-0 opacity-10">
          <img src={img2} alt="Kids dance classes" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30" />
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
                  Kids Dance Classes
                </span>
                <h1 className="mt-4 text-5xl md:text-6xl font-bold leading-tight">
                  Let your young dancer shine with fun, confidence and stage-ready energy.
                </h1>
                <p className="mt-6 text-muted-foreground leading-relaxed text-xl">
                  Age-appropriate dance classes for boys and girls designed to keep every child engaged, active and excited to learn.
                </p>

                <div className="mt-10 grid gap-6 sm:grid-cols-3 items-stretch">
                  <div className="rounded-[2rem] border border-primary/20 bg-secondary/80 p-8 shadow-sm min-h-[220px] flex flex-col justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">Age group</p>
                      <p className="mt-4 text-2xl font-semibold">5 to 10 years</p>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">Both boys and girls welcome.</p>
                  </div>
                  <div className="rounded-[2rem] border border-primary/20 bg-secondary/80 p-8 shadow-sm min-h-[220px] flex flex-col justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">Price</p>
                      <p className="mt-4 text-2xl font-semibold">₹2,499 / month</p>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">All classes include choreography practice.</p>
                  </div>
                  <div className="rounded-[2rem] border border-primary/20 bg-secondary/80 p-8 shadow-sm min-h-[220px] flex flex-col justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">Days</p>
                      <p className="mt-4 text-2xl font-semibold">Mon · Wed · Fri</p>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">Three weekly dance batches.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] overflow-hidden border border-border shadow-xl">
                <img src={img2} alt="Kids dance" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-border bg-card p-8 shadow-xl">
            <div className="inline-flex items-center gap-3 text-primary font-semibold uppercase tracking-[0.35em] text-xs mb-4">
              <Music className="w-4 h-4" /> Class features
            </div>
            <ul className="space-y-4 text-muted-foreground">
              <li className="rounded-3xl border border-border bg-secondary/70 p-5">Fun Bollywood and trending dance steps.</li>
              <li className="rounded-3xl border border-border bg-secondary/70 p-5">Confidence-building performance preparation.</li>
              <li className="rounded-3xl border border-border bg-secondary/70 p-5">Small groups for attention and safety.</li>
            </ul>
          </div>

          <div className="rounded-[2rem] border border-border bg-primary/5 p-8 shadow-xl">
            <div className="flex items-center gap-3 text-primary font-semibold uppercase tracking-[0.35em] text-xs mb-4">
              <Sparkles className="w-4 h-4" /> Why parents choose us
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Structured practice, positive coaching, and lively routines help children stay engaged while building coordination, rhythm and self-belief.
            </p>
            <div className="mt-6 rounded-3xl bg-secondary/70 p-5">
              <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">Contact</p>
              <p className="mt-3 flex items-center gap-2 text-xl font-semibold text-primary">
                <Phone className="w-5 h-5" /> +91 82487 45179
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default KidsDanceClasses;
