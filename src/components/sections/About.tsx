import aboutImg from "@/assets/about.jpeg";
import { Sparkles, Lightbulb } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative">
          <div className="absolute -inset-4 bg-primary/10 rounded-3xl rotate-3" />
          <img
            src={aboutImg}
            alt="Queen's Lab Turf grand opening"
            className="relative rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
          />
        </div>

        <div>
          <span className="text-primary font-semibold tracking-widest text-sm uppercase">About Us</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-6 leading-tight">
            A Royal Arena for <span className="text-primary italic">True Champions</span>
          </h2>

          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            KVskyturf available in weekdays and weekends. Football and cricket turfs are available — book your slot from site and made payment offline. KVskyturf is the best platform to boost your sports skills, also a best place for physic.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 bg-card rounded-xl shadow-sm hover:shadow-lg transition-all">
              <Sparkles className="text-primary shrink-0 mt-1" />
              <div>
                <div className="font-semibold">Premium Turf</div>
                <div className="text-sm text-muted-foreground">FIFA-grade quality</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-card rounded-xl shadow-sm hover:shadow-lg transition-all">
              <Lightbulb className="text-primary shrink-0 mt-1" />
              <div>
                <div className="font-semibold">Pro Lighting</div>
                <div className="text-sm text-muted-foreground">Day & night ready</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
