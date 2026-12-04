import Container from "../components/Container";
import ExternalLink from "../components/ExternalLink";
import PageMeta from "../components/writing/PageMeta";
import { papersInGroup, readingGroups, readingIntro } from "../data/reading";

/**
 * The reading list: four groups of papers, each a
 * row of year, title with authors, and one line on why it matters. Rows keep
 * the order of src/data/reading.ts.
 */
export default function Reading() {
  return (
    <Container className="pb-[88px] pt-14">
      <PageMeta title="Reading" description={readingIntro} />
      <h1 className="text-[clamp(36px,4.6vw,56px)] leading-[1.05]">Reading</h1>
      <p className="mt-4 max-w-[36em] text-[20px] text-ink-soft">
        {readingIntro}
      </p>

      {readingGroups.map((group) => (
        <section key={group} className="mt-14" aria-labelledby={slug(group)}>
          <h2 id={slug(group)} className="text-[28px] leading-tight">
            {group}
          </h2>
          <ul className="mt-4 border-t border-rule">
            {papersInGroup(group).map((paper) => (
              <li
                key={paper.href}
                className="flex flex-wrap gap-x-8 gap-y-2 border-b border-rule py-6"
              >
                <p className="flex-[0_0_60px] text-[15px] tabular-nums text-muted">
                  {paper.year}
                </p>
                <div className="min-w-0 flex-[2_1_420px]">
                  <h3 className="text-[22px] leading-snug">
                    <ExternalLink
                      href={paper.href}
                      className="text-ink no-underline hover:text-accent hover:underline"
                    >
                      {paper.title}
                    </ExternalLink>
                  </h3>
                  <p className="text-[15px] text-muted">{paper.authors}</p>
                </div>
                <p className="flex-[1_1_300px]">{paper.note}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Container>
  );
}

function slug(text: string): string {
  return `group-${text.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}
