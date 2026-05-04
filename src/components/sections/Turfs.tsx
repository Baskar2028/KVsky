import cricket from "@/assets/turf-cricket.jpeg";
import football from "@/assets/turf-football.jpeg";
import img1png from "@/assets/img1.png";
import img1jpeg from "@/assets/img1.jpeg";
import img2 from "@/assets/img2.jpeg";
import { Link } from "react-router-dom";

const turfs = [
  {
    img: cricket,
    title: "Cricket Turf",
    slug: "cricket",
    desc: "Professional pitch with high-quality turf and lighting — built for serious play and unforgettable matches.",
  },
  {
    img: football,
    title: "Football Turf",
    slug: "football",
    desc: "Spacious ground for energetic matches and tournaments. Smooth surface, true bounce, total grip.",
  },
];

const extraServices = [
  {
    title: "Football Coaching",
    desc: "Train with expert coaches at KV Sky Turf for stronger technique and smarter play.",
    to: "/services/football-coaching",
    img: img1png,
  },
  {
    title: "Group Fitness Training",
    desc: "High-energy group workouts for endurance, strength, and team motivation.",
    to: "/services/group-fitness-training",
    img: img1jpeg,
  },
  {
    title: "Kids Dance Classes",
    desc: "Fun dance routines for kids aged 5 to 10 with confidence-building performance practice.",
    to: "/services/kids-dance-classes",
    img: img2,
  },
];

const Turfs = () => {
  return (
    <section id="turfs" className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest text-sm uppercase">Our Turfs</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Choose Your <span className="text-primary italic">Battlefield</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {turfs.map((t) => (
            <div
              key={t.title}
              className="group relative bg-card rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="overflow-hidden aspect-[4/3]">
                <img
                  src={t.img}
                  alt={t.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                Available
              </div>
              <div className="p-8">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {t.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{t.desc}</p>
                <div className="flex flex-wrap gap-3">
                  <Link to={`/book/${t.slug}`} className="btn-red">
                    Book Now
                  </Link>
                  <Link
                    to={`/book/${t.slug}`}
                    className="px-5 py-2.5 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold transition-all"
                  >
                    View Pricing
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <span className="text-primary font-semibold tracking-widest text-sm uppercase">You also prefer</span>
          <h3 className="text-3xl md:text-4xl font-bold mt-3">Extra activities to complement your turf experience</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            Explore tailored coaching, group fitness, and kids dance programs designed to keep members active, motivated and growing every week.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {extraServices.map((service) => (
            <div key={service.title} className="group overflow-hidden rounded-3xl bg-card border border-border shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-primary">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-2xl bg-primary/90 px-4 py-2 text-sm font-semibold text-primary-foreground">
                  {service.title}
                </div>
              </div>
              <div className="p-7">
                <p className="text-muted-foreground leading-relaxed mb-6">{service.desc}</p>
                <Link
                  to={service.to}
                  className="inline-flex items-center justify-center rounded-full border-2 border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
                >
                  View More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Turfs;
