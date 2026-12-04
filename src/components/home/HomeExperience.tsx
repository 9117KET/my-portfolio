import { Link } from "react-router";
import Container from "../Container";
import SectionHeading from "../SectionHeading";
import { experience } from "../../data/experience";
import { homeRoles } from "./homeData";

export default function HomeExperience() {
  return (
    <Container as="section" id="experience" className="py-14 sm:py-[72px]">
      <SectionHeading>Experience</SectionHeading>
      <ul className="mt-8 border-t border-rule">
        {homeRoles(experience).map((role) => (
          <li
            key={role.id}
            className="flex flex-wrap gap-x-8 gap-y-1 border-b border-rule py-[18px]"
          >
            <p className="flex-[0_0_190px] text-muted">{role.duration}</p>
            <p className="min-w-0 flex-[1_1_260px] font-semibold">
              {role.role}
            </p>
            <p className="min-w-0 flex-[1_1_260px]">
              {role.company}, {role.location}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-5">
        <Link to="/experience" className="inline-flex min-h-11 items-center">
          See all roles with what I did in each
        </Link>
      </p>
    </Container>
  );
}
