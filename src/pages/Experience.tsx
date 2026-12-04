import Container from "../components/Container";
import RoleRow from "../components/experience/RoleRow";
import PageMeta from "../components/writing/PageMeta";
import { education } from "../data/education";
import { experience } from "../data/experience";

const intro = "Every role, newest first, with what I did in each.";

/**
 * All roles in the order of src/data/experience.ts (newest first), then
 * education, written as on Home: "degree, school, when".
 */
export default function Experience() {
  return (
    <Container className="pb-[88px] pt-14">
      <PageMeta title="Experience" description={intro} />
      <h1 className="text-[clamp(36px,4.6vw,56px)] leading-[1.05]">
        Experience
      </h1>
      <p className="mt-4 max-w-[36em] text-[20px] text-ink-soft">{intro}</p>

      <ul className="mt-12 border-t border-rule">
        {experience.map((role) => (
          <RoleRow key={role.id} role={role} />
        ))}
      </ul>

      <section className="mt-16" aria-labelledby="education">
        <h2 id="education" className="text-[28px] leading-tight">
          Education
        </h2>
        <ul className="mt-4 border-t border-rule">
          {education.map((item) => (
            <li key={item.degree} className="border-b border-rule py-5">
              <span className="font-semibold">{item.degree}</span>,{" "}
              {item.school}, {item.when}
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
