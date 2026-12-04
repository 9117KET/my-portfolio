import type { ExperienceItem } from "../../types/experience";

interface RoleRowProps {
  role: ExperienceItem;
}

/**
 * One role as a row: dates on the left, then role, organisation and place,
 * then what I did (at most four points). No card, no hover.
 */
export default function RoleRow({ role }: RoleRowProps) {
  return (
    <li className="flex flex-wrap gap-x-8 gap-y-2 border-b border-rule py-7">
      <p className="flex-[0_0_190px] tabular-nums text-muted">
        {role.duration}
      </p>
      <div className="min-w-0 flex-[1_1_480px]">
        <h2 className="text-[22px] leading-snug">{role.role}</h2>
        <p className="mt-1">
          {role.company}
          <span className="text-muted">, {role.location}</span>
        </p>
        {role.responsibilities.length > 0 ? (
          <ul className="mt-4 max-w-[65ch] list-disc space-y-2 pl-5 text-ink-soft marker:text-muted">
            {role.responsibilities.slice(0, 4).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  );
}
