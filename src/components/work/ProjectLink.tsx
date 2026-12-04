import { Link } from "react-router";
import ExternalLink from "../ExternalLink";
import type { ProjectLink as ProjectLinkData } from "../../types/project";

interface ProjectLinkProps {
  link: ProjectLinkData;
  className?: string;
}

/** A project link: a route on this site, or another site in a new tab. */
export default function ProjectLink({ link, className }: ProjectLinkProps) {
  if (link.href.startsWith("/")) {
    return (
      <Link to={link.href} className={className}>
        {link.label}
      </Link>
    );
  }
  return (
    <ExternalLink href={link.href} className={className}>
      {link.label}
    </ExternalLink>
  );
}
