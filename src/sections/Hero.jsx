import { Button } from "@/components/Button";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Twitter,
  Download,
  ArrowLeft,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "GraphQL",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "AWS",
  "Vercel",
  "Tailwind CSS",
  "Prisma",
  "Jest",
  "Cypress",
  "Figma",
  "Git",
  "GitHub Actions",
];

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Green Dots Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${15 + Math.random() * 20
                }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT COLUMN (empty for now or image later) */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative w-full max-w-xl">
              {/* Image */}
              <img
                src="/devimage.png" // <-- replace with your image path
                alt="Developer workspace"
                className="relative w-full h-auto rounded-2xl shadow-2xl border border-white/10 object-cover opacity-75"
              />

            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-8 text-right ml-auto">

            {/* Headline */}
            <div className="space-y-4 text-right">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Hi i'm <span className="text-primary glow-text">Gemry</span>
                <br />
                a web developer building practical
                <br />
                <span className="font-serif italic font-normal text-white">
                  and user-friendly application
                </span>
              </h1>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 justify-end animate-fade-in animation-delay-300">
              <Button size="lg">
                <ArrowLeft className="w-5 h-5" /> Contact Me
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 justify-end animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">
                Follow me:
              </span>

              {[
                { icon: Github, href: "https://github.com/bgemry/" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/gemry-bulante-013015179/" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};