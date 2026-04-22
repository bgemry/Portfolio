import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "I write code that's easy to read and update.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "I try to keep apps fast and smooth to use.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "I work well with others to get things done.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "I keep learning and improving how I build things.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
              About
              <span className="font-serif italic font-normal text-white">
                {" "}
                me
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm web developer with nearly 5 years of experience maintaining and
                improving production systems. Skilled in debugging, refining
                user interfaces, and building practical solutions. Currently
                focused on growing into a more well-rounded developer.
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center mx-auto justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-center">{item.title}</h3>
                <p className="text-sm text-muted-foreground text-center">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
