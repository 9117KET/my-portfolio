import Container from "../Container";
import ExternalLink from "../ExternalLink";
import { education } from "../../data/education";
import { recognition } from "../../data/recognition";

// The dark band on Home. The shared .inverse class (src/App.css) sets the
// inverse ground, headings, links and focus ring.
const heading =
  "text-[28px] font-[650] leading-tight text-inverse-ink sm:text-[34px]";
const strong = "font-semibold text-inverse-ink";

export default function RecognitionBand() {
  return (
    <section className="inverse text-inverse-muted">
      <Container className="flex flex-wrap gap-14 py-14 sm:py-[72px]">
        <div id="recognition" className="min-w-0 flex-[1_1_380px] scroll-mt-6">
          <h2 className={heading}>Recognition</h2>
          <ul className="mt-5 flex flex-col gap-3.5">
            {recognition.map((award) => (
              <li key={award.name}>
                {award.href ? (
                  <ExternalLink href={award.href} className="font-semibold">
                    {award.name}
                  </ExternalLink>
                ) : (
                  <span className={strong}>{award.name}</span>
                )}
                , {award.date}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 flex-[1_1_380px]">
          <h2 className={heading}>Education</h2>
          <ul className="mt-5 flex flex-col gap-3.5">
            {education.map((degree) => (
              <li key={degree.degree}>
                <span className={strong}>{degree.degree}</span>, {degree.school}
                , {degree.when}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
