import EnquiryForm from "./EnquiryForm";
import { Reveal } from "./ui";

/* Full-width inline enquiry block for long pages, so a reader never has to
   scroll back to the hero to enquire. */
export default function LeadSection({
  eyebrow,
  heading,
  body,
  points,
  formName,
}: {
  eyebrow: string;
  heading: string;
  body: string;
  points: string[];
  formName: string;
}) {
  return (
    <section className="section-y bg-forest text-[#F3EDE1]">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <span className="eyebrow mb-4 text-gold-light">{eyebrow}</span>
          <p className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] leading-tight text-white">{heading}</p>
          <p className="mt-6 max-w-xl text-[#F3EDE1]/80">{body}</p>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-sm">
                <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-gold" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <EnquiryForm compact formName={formName} />
        </Reveal>
      </div>
    </section>
  );
}
