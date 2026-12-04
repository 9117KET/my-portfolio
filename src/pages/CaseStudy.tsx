import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router";
import ButtonLink from "../components/ButtonLink";
import Container from "../components/Container";
import { neighbours } from "../components/work/neighbours";
import PageMeta from "../components/writing/PageMeta";
import { canonicalFor } from "../components/writing/meta";
import { projectBySlug } from "../data/projects";
import NotFound from "./NotFound";

// One case study: lead, facts, then the problem, what I built and the result. A
// section is shown only when src/data/projects.ts has text for it.

function Section({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs?: string[];
}) {
  if (!paragraphs || paragraphs.length === 0) return null;
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="text-[28px] font-[650] leading-tight">{title}</h2>
      {paragraphs.map((text) => (
        <p
          key={text}
          className="mt-3.5 max-w-[38em] text-[18px] leading-relaxed"
        >
          {text}
        </p>
      ))}
    </section>
  );
}

function Fact({ term, value }: { term: string; value: string }) {
  if (!value) return null;
  return (
    <div className="mb-4 last:mb-0">
      <dt className="text-[15px] text-muted">{term}</dt>
      <dd className="mt-0.5">{value}</dd>
    </div>
  );
}

export default function CaseStudy() {
  const { slug = "" } = useParams();
  const project = projectBySlug(slug);

  if (!project) {
    return (
      <>
        <Helmet>
          <meta name="robots" content="noindex" />
        </Helmet>
        <NotFound />
      </>
    );
  }

  const { previous, next } = neighbours(project.slug);
  const hasStory = [project.problem, project.built, project.result].some(
    (paragraphs) => paragraphs !== undefined && paragraphs.length > 0,
  );

  return (
    <Container className="pb-[88px] pt-10">
      <PageMeta
        title={project.name}
        description={project.summary}
        canonical={canonicalFor(`/work/${project.slug}`)}
      />

      <p className="text-base">
        <Link to="/work">Back to all work</Link>
      </p>
      <h1 className="mt-5 max-w-[16ch] text-[clamp(36px,4.6vw,56px)] font-[650] leading-[1.05]">
        {project.name}
      </h1>
      <p className="mt-5 max-w-[32em] text-[20px] leading-[1.45] text-ink-soft sm:text-[22px]">
        {project.lead}
      </p>

      <div className="mt-14 flex flex-wrap items-start gap-14">
        {hasStory ? (
          <div className="min-w-0 flex-[999_1_560px]">
            <Section title="The problem" paragraphs={project.problem} />
            <Section title="What I built" paragraphs={project.built} />
            <Section title="The result" paragraphs={project.result} />
          </div>
        ) : null}

        <aside
          aria-label="Project facts"
          className="w-full flex-[1_1_260px] rounded-panel border border-rule bg-surface p-6 text-base sm:max-w-[320px]"
        >
          <dl>
            <Fact term="What it was" value={project.meta} />
            <Fact term="Status" value={project.status} />
            <Fact term="My part" value={project.myPart} />
            <Fact term="Built with" value={project.stack.join(", ")} />
          </dl>
          {project.links.length > 0 ? (
            <ul className="mt-5 flex flex-col gap-3">
              {project.links.map((link, i) => {
                const variant = i === 0 ? "ink" : "outline";
                return (
                  <li key={link.href}>
                    {link.href.startsWith("/") ? (
                      <ButtonLink
                        to={link.href}
                        variant={variant}
                        className="w-full text-center"
                      >
                        {link.label}
                      </ButtonLink>
                    ) : (
                      <ButtonLink
                        href={link.href}
                        variant={variant}
                        className="w-full text-center"
                      >
                        {link.label}
                      </ButtonLink>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </aside>
      </div>

      {previous || next ? (
        <nav
          aria-label="More work"
          className="mt-[72px] flex flex-wrap justify-between gap-4 border-t border-rule pt-7"
        >
          {previous ? (
            <Link
              to={`/work/${previous.slug}`}
              className="inline-flex min-h-11 items-center"
            >
              Previous: {previous.name}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to={`/work/${next.slug}`}
              className="inline-flex min-h-11 items-center"
            >
              Next: {next.name}
            </Link>
          ) : null}
        </nav>
      ) : null}
    </Container>
  );
}
