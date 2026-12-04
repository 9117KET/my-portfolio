import Container from "../components/Container";
import ExternalLink from "../components/ExternalLink";
import StatusDot from "../components/StatusDot";
import WorkRow from "../components/work/WorkRow";
import { workGroups } from "../components/work/workGroups";
import PageMeta from "../components/writing/PageMeta";
import { canonicalFor } from "../components/writing/meta";
import { contactLink } from "../data/constants";

const intro =
  "Nine projects, grouped by where they stand today. Each one says what it does, what I used, and whether it is still running.";

export default function Work() {
  return (
    <Container className="pb-[88px] pt-14">
      <PageMeta
        title="Work"
        description={intro}
        canonical={canonicalFor("/work")}
      />

      <h1 className="text-[clamp(36px,4.6vw,56px)] font-[650] leading-[1.05]">
        Work
      </h1>
      <p className="mt-4 max-w-[36em] text-[20px] leading-normal text-ink-soft">
        {intro}
      </p>

      {workGroups().map(({ group, label, projects }) => (
        <section
          key={group}
          aria-labelledby={`group-${group}`}
          className="mt-16"
        >
          <h2
            id={`group-${group}`}
            className="flex items-center gap-3 text-[28px] font-[650] leading-tight"
          >
            {group === "running" ? <StatusDot /> : null}
            {label}
          </h2>
          <ul className="mt-4 border-t border-rule">
            {projects.map((project) => (
              <WorkRow key={project.slug} project={project} />
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-12 max-w-[36em]">
        Earlier course and practice projects are on{" "}
        <ExternalLink href={contactLink("github")}>GitHub</ExternalLink>.
      </p>
    </Container>
  );
}
