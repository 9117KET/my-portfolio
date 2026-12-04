import { contactLink, cvLink } from "../data/constants";
import ButtonLink from "./ButtonLink";
import Container from "./Container";
import ExternalLink from "./ExternalLink";

/** Contact block at the end of every page. Anchor: #contact. */
export default function Footer() {
  return (
    <footer id="contact" className="border-t border-rule">
      <Container className="flex flex-wrap justify-between gap-10 py-14">
        <div className="min-w-0 flex-[1_1_380px]">
          <h2 className="font-heading text-[28px] font-[650] leading-tight sm:text-[34px]">
            Get in touch
          </h2>
          <p className="mt-3.5 max-w-[30em] text-ink-soft">
            Email is the fastest way to reach me. English, or German at B1.
          </p>
          <p className="mt-5 flex flex-wrap gap-3.5">
            <ButtonLink href={contactLink("email")} variant="accent">
              Write an email
            </ButtonLink>
            <ButtonLink href={cvLink} variant="outline">
              Download CV (PDF)
            </ButtonLink>
          </p>
        </div>
        <ul className="flex flex-[0_1_300px] flex-col gap-1.5 text-base">
          <li>
            <ExternalLink
              href={contactLink("linkedin")}
              className="inline-flex min-h-11 items-center"
            >
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <ExternalLink
              href={contactLink("github")}
              className="inline-flex min-h-11 items-center"
            >
              GitHub
            </ExternalLink>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
