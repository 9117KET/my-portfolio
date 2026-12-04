import ButtonLink from "../ButtonLink";
import Container from "../Container";
import { contactLink, tagline } from "../../data/constants";
import { currentStudyNote } from "../../data/education";
import portraitAvif from "./portrait.avif";
import portraitPng from "./portrait.png";
import portraitWebp from "./portrait.webp";

// The portrait is cropped to 4:5 (391 by 489 px) and served as AVIF and WebP,
// with a PNG fallback.
const intro =
  "Software engineer in Germany with a B.Sc. in Computer Science. I built and operate InfraRadar, a live platform that collects infrastructure project data automatically. My thesis cut the hallucination rate of an LLM physics tutor from 26.7% to 6.7%.";

export default function Opening() {
  return (
    <Container as="section" className="py-12 sm:py-[72px]">
      {/* The heading runs the full column, above the text and the portrait. */}
      <h1 className="text-balance text-[clamp(38px,5.2vw,64px)] font-[650] leading-[1.04]">
        {tagline}
      </h1>
      <div className="mt-7 flex flex-wrap items-end gap-10">
        <div className="min-w-0 flex-[999_1_560px]">
          <p className="max-w-[34em] text-[19px] leading-normal text-ink-soft sm:text-[21px]">
            {intro}
          </p>
          <p className="mt-4 max-w-[34em] border-l-[3px] border-accent pl-3.5 text-ink-soft">
            {currentStudyNote}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <ButtonLink to="/work">See the work</ButtonLink>
            <a
              href={contactLink("email")}
              className="inline-flex min-h-11 items-center px-1.5 font-medium"
            >
              Email me
            </a>
          </div>
        </div>
        <div className="w-full max-w-[280px] flex-[1_1_240px]">
          <picture className="block aspect-[4/5] overflow-hidden rounded-[10px] bg-accent/15">
            <source type="image/avif" srcSet={portraitAvif} />
            <source type="image/webp" srcSet={portraitWebp} />
            <img
              src={portraitPng}
              width={391}
              height={489}
              alt="Portrait of Kinlo Tangiri"
              decoding="async"
              className="block h-full w-full object-cover object-top"
            />
          </picture>
        </div>
      </div>
    </Container>
  );
}
