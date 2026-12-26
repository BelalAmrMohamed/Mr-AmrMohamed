"use client";
import { testimonials } from "@/data/content";
import { Reveal } from "./ui";
import { useT } from "./Lang";

export default function Testimonials() {
  const t = useT();
  if (!testimonials.length) return null;
  return (
    <section id="testimonials" className="container-x py-28 md:py-40">
      <Reveal><p className="eyebrow mb-4">{t("Testimonials")}</p><h2 className="h2">{t("What students and parents say.")}</h2></Reveal>
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {testimonials.map((x) => (
          <Reveal key={x.name + x.quote}>
            <figure className="card h-full p-8" dir="auto">
              <blockquote className="text-lg">“{x.quote}”</blockquote>
              <figcaption className="mt-5 text-sm text-muted"><b className="block text-fg">{x.name}</b>{x.role}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
