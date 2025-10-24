import Header from "@/components/Header";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export default function HomePage() {
  return (
    <>
      <Header />

      {/* Hero */}
      <Section>
        <div className="grid gap-6 md:grid-cols-2 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-400 mb-2">
              Hello! I’m Gabri
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
              I build clean, fast web experiences.
            </h1>
            <p className="mt-4 text-zinc-300">
              Frontend-focused developer with an eye for detail. Below are some
              selected projects—let’s work together.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#projects"
                className="rounded-xl px-4 py-2 bg-white text-zinc-900 font-medium"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-xl px-4 py-2 border border-zinc-700 text-zinc-100"
              >
                Get in Touch
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-800 p-6">
            <ul className="grid gap-3 text-sm">
              <li>⚡ Next.js 16 (App Router)</li>
              <li>🎨 Tailwind CSS</li>
              <li>🧰 TypeScript</li>
              <li>🚀 Deployed on Vercel</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </Section>

      {/* About */}
      <Section id="about" title="About">
        <div className="prose prose-invert max-w-none">
          <p>
            I’m a developer who loves shipping delightful user interfaces. I care
            about performance, accessibility, and maintainability.
          </p>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact">
        <div className="rounded-2xl border border-zinc-800 p-6 max-w-xl">
          <p className="text-zinc-300 mb-4">
            Email me at{" "}
            <a className="underline" href="mailto:you@example.com">
              you@example.com
            </a>{" "}
            or DM me on{" "}
            <a className="underline" href="https://x.com/your-handle" target="_blank">
              X/Twitter
            </a>.
          </p>
          <p className="text-sm text-zinc-400">
            Replace this box with a form later if you want (Resend, Formspree,
            etc.).
          </p>
        </div>
      </Section>

      <footer className="mx-auto max-w-6xl px-4 sm:px-6 py-10 text-sm text-zinc-500">
        © {new Date().getFullYear()} Gabri. All rights reserved.
      </footer>
    </>
  );
}
