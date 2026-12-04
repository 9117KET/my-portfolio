import { Link } from "react-router";
import type { Project } from "../../types/project";

/** One project on the Work index: name and meta, summary, stack. */
export default function WorkRow({ project }: { project: Project }) {
  return (
    <li className="flex flex-wrap gap-x-8 gap-y-2 border-b border-rule py-6">
      <div className="min-w-0 flex-[1_1_250px]">
        <h3 className="text-[22px] font-[650] leading-snug">
          <Link
            to={`/work/${project.slug}`}
            className="text-ink no-underline hover:text-accent hover:underline"
          >
            {project.name}
          </Link>
        </h3>
        <p className="text-[15px] text-muted">{project.meta}</p>
      </div>
      <p className="min-w-0 flex-[2_1_420px] text-ink-soft">
        {project.summary}
      </p>
      <p className="min-w-0 flex-[1_1_220px] text-[15px] text-muted">
        {project.stack.join(", ")}
      </p>
    </li>
  );
}
