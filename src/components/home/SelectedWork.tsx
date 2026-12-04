import { Link } from "react-router";
import Container from "../Container";
import SectionHeading from "../SectionHeading";
import StatusDot from "../StatusDot";
import Tag from "../Tag";
import ProjectLink from "../work/ProjectLink";
import { projects, selectedProjects } from "../../data/projects";
import type { Project } from "../../types/project";

function Aside({ aside }: { aside: NonNullable<Project["aside"]> }) {
  const List = aside.ordered ? "ol" : "ul";
  return (
    <div className="min-w-0 flex-[1_1_320px] rounded-panel bg-ground p-6">
      <p className="font-semibold">{aside.title}</p>
      {aside.items.length === 1 ? (
        <p className="mt-2.5 text-base text-ink-soft">{aside.items[0]}</p>
      ) : (
        <List
          className={`mt-3 flex flex-col gap-1.5 pl-[22px] text-base text-ink-soft ${
            aside.ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {aside.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      )}
    </div>
  );
}

function SelectedProject({ project }: { project: Project }) {
  return (
    <article className="mt-12 flex flex-wrap items-start gap-10 border-t border-rule pt-10">
      <div className="min-w-0 flex-[999_1_460px]">
        <p
          className={`flex items-center gap-2 text-[15px] font-medium ${
            project.live ? "text-accent" : "text-muted"
          }`}
        >
          {project.live ? <StatusDot /> : null}
          {project.status}
        </p>
        <h3 className="mt-2.5 text-[24px] font-[650] leading-tight sm:text-[28px]">
          <Link
            to={`/work/${project.slug}`}
            className="text-ink no-underline hover:text-accent hover:underline"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-3 max-w-[36em]">{project.summary}</p>
        <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-x-6">
          <li>
            <Link
              to={`/work/${project.slug}`}
              className="inline-flex min-h-11 items-center"
            >
              Read the case study
            </Link>
          </li>
          {project.links.map((link) => (
            <li key={link.href}>
              <ProjectLink
                link={link}
                className="inline-flex min-h-11 items-center"
              />
            </li>
          ))}
        </ul>
      </div>
      {project.aside ? <Aside aside={project.aside} /> : null}
    </article>
  );
}

export default function SelectedWork() {
  return (
    <section className="border-y border-rule bg-surface">
      <Container className="py-14 sm:py-[72px]">
        <SectionHeading
          action={<Link to="/work">{`All ${projects.length} projects`}</Link>}
        >
          Selected work
        </SectionHeading>
        {selectedProjects().map((project) => (
          <SelectedProject key={project.slug} project={project} />
        ))}
      </Container>
    </section>
  );
}
